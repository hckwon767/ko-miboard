#!/usr/bin/env node
// 업스트림 MIBoard 소스에 한국어를 입히고 러시아어를 제거합니다.
//   node scripts/localize.mjs <업스트림 디렉터리> [--default-ko] [--repo 계정/저장소]
// --repo: 대시보드의 업데이트 확인과 dist.zip 안내가 가리킬 저장소 (기본값: $GITHUB_REPOSITORY)
// 기존 코드와 맞지 않는 부분이 있으면 조용히 넘어가지 않고 오류로 중단합니다.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const args = process.argv.slice(2)
const repoIndex = args.indexOf('--repo')
const repo = repoIndex >= 0 ? args[repoIndex + 1] : process.env.GITHUB_REPOSITORY
if (!repo || !/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('--repo 계정/저장소 를 지정하세요 (예: --repo hckwon767/ko-miboard)')
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && i !== repoIndex + 1) ?? '')
const defaultKo = args.includes('--default-ko')
const here = path.dirname(new URL(import.meta.url).pathname)
const translations = path.resolve(here, '../translations/ko')

const p = (...parts) => path.join(root, ...parts)
const read = f => fs.readFileSync(p(f), 'utf8')
const write = (f, s) => fs.writeFileSync(p(f), s)
const report = []

if (!fs.existsSync(p('src/lib/i18n.svelte.ts'))) throw new Error(`MIBoard 소스가 아닙니다: ${root}`)

/** 문자열을 정확히 한 번 치환하고, 없으면 실패합니다. */
function edit(file, from, to, { optional = false } = {}) {
  const s = read(file)
  if (!s.includes(from)) {
    if (optional) return console.log(`  (건너뜀) ${file}`)
    throw new Error(`${file}: 예상한 코드를 찾지 못했습니다. 업스트림이 바뀌었을 수 있습니다.\n--- 찾던 내용 ---\n${from}`)
  }
  write(file, s.replace(from, () => to))
  console.log(`  수정 ${file}`)
}

// 1) 번역 파일 복사 -------------------------------------------------------
const koDir = p('src/lib/locales/ko')
fs.rmSync(koDir, { recursive: true, force: true })
fs.mkdirSync(koDir, { recursive: true })
for (const f of fs.readdirSync(translations)) fs.copyFileSync(path.join(translations, f), path.join(koDir, f))

// 2) ko.ts 집계 파일을 en.ts 에서 생성 (새 섹션 파일이 생겨도 자동 반영) ------
write('src/lib/locales/ko.ts', read('src/lib/locales/en.ts').replaceAll('{ en as', '{ ko as').replaceAll("'./en/", "'./ko/"))

// 3) 새로 생긴/누락된 키는 영어 원문으로 채우고, 사라진 키는 제거 --------------
for (const file of fs.readdirSync(p('src/lib/locales/en')).filter(f => f.endsWith('.ts'))) {
  const en = (await import(pathToFileURL(p('src/lib/locales/en', file)).href)).en
  const target = p('src/lib/locales/ko', file)
  const base = file.replace(/\.ts$/, '')
  if (!fs.existsSync(target)) {
    fs.writeFileSync(target, `import type { Message } from '../../i18n-types'\nimport type { en } from '../en/${base}'\n\nexport const ko: Record<keyof typeof en, Message> = {\n}\n`)
  }
  const ko = (await import(pathToFileURL(target).href + `?t=${Date.now()}`)).ko ?? {}
  let text = fs.readFileSync(target, 'utf8')
  const missing = Object.keys(en).filter(k => !(k in ko))
  const extra = Object.keys(ko).filter(k => !(k in en))
  for (const key of extra) {
    const line = new RegExp(`^  '${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}':.*\\n`, 'm')
    if (!line.test(text)) throw new Error(`${file}: 사용하지 않는 키 '${key}'를 제거하지 못했습니다(여러 줄 값?). 직접 삭제하세요.`)
    text = text.replace(line, '')
    report.push(`제거(원문에서 삭제됨): ${base} · ${key}`)
  }
  if (missing.length) {
    const rows = missing.map(k => `  ${JSON.stringify(k).replace(/^"|"$/g, "'")}: ${JSON.stringify(en[k])},\n`).join('')
    const end = text.lastIndexOf('\n}')
    text = text.slice(0, end + 1) + rows + text.slice(end + 1)
    for (const k of missing) report.push(`미번역(영어로 대체): ${base} · ${k}`)
  }
  fs.writeFileSync(target, text)
}

// 4) 러시아어 제거 ---------------------------------------------------------
fs.rmSync(p('src/lib/locales/ru'), { recursive: true, force: true })
fs.rmSync(p('src/lib/locales/ru.ts'), { force: true })

edit('src/lib/i18n.svelte.ts',
  "  ru: { label: 'Русский', intlLocale: 'ru-RU', dir: 'ltr', load: () => import('./locales/ru') },\n",
  "  ko: { label: '한국어', intlLocale: 'ko-KR', dir: 'ltr', load: () => import('./locales/ko') },\n")
if (defaultKo) edit('src/lib/i18n.svelte.ts', "DEFAULT_LOCALE: Locale = 'en'", "DEFAULT_LOCALE: Locale = 'ko'")

edit('src/components/SettingsSync.svelte',
  "value === 'ru' ? 'Русский' : 'English'",
  "value === 'ko' ? '한국어' : 'English'")

edit('src/Bootstrap.svelte',
  /const text = \$derived\(i18n\.locale === 'ru'\n\s+\? \{[^\n]*\}\n/.exec(read('src/Bootstrap.svelte'))?.[0] ?? '\0',
  "const text = $derived(i18n.locale === 'ko'\n    ? { loading: '언어 불러오는 중…', title: '언어를 불러오지 못했습니다', hint: '연결 상태를 확인하고 앱을 새로고침하세요.', reload: '앱 새로고침' }\n")

edit('src/lib/settings-transfer.ts', "locale?: 'en' | 'ru';", "locale?: 'en' | 'ko';")
edit('src/lib/settings-transfer.ts', "locale: locale === 'ru' ? 'ru' : 'en',", "locale: locale === 'ko' ? 'ko' : 'en',")
edit('src/lib/settings-transfer.ts', "p.locale === 'en' || p.locale === 'ru'", "p.locale === 'en' || p.locale === 'ko'")
edit('src/lib/geography.ts', "locale = 'ru'", "locale = 'ko'", { optional: true })
edit('index.html', 'MIBoard — панель управления mihomo.', 'MIBoard — mihomo 대시보드.', { optional: true })

// 5) 업데이트 확인 대상을 이 저장소의 릴리스로 변경 ---------------------------
//    (릴리스 API, dist.zip 링크, 릴리스 URL 검증 3곳 + 설정 화면 안내가 모두 이 값을 사용)
{
  const file = 'src/lib/app-version.ts'
  const upstream = 'blagodaren/miboard'
  const text = read(file)
  const count = text.split(upstream).length - 1
  if (count < 3) throw new Error(`${file}: 업스트림 저장소 참조를 ${count}곳만 찾았습니다(3곳 예상). 업스트림 구조가 바뀌었을 수 있습니다.`)
  write(file, text.replaceAll(upstream, repo))
  console.log(`  수정 ${file} (${upstream} → ${repo}, ${count}곳)`)
  // 다른 소스에 남은 참조가 있으면 알려줌
  const stray = []
  const walk = d => fs.readdirSync(p(d), { withFileTypes: true }).forEach(e => {
    const rel = path.join(d, e.name)
    if (e.isDirectory()) walk(rel)
    else if (/\.(ts|svelte|js|html)$/.test(e.name) && read(rel).includes(upstream)) stray.push(rel)
  })
  walk('src')
  if (stray.length) throw new Error(`업스트림 저장소 참조가 남아 있습니다: ${stray.join(', ')}`)
}

// 6) 남은 러시아어 참조 점검 ------------------------------------------------
const leftovers = []
for (const f of ['src/Bootstrap.svelte', 'src/lib/i18n.svelte.ts', 'src/lib/settings-transfer.ts', 'src/components/SettingsSync.svelte']) {
  if (/'ru'|"ru"|ru-RU|locales\/ru/.test(read(f))) leftovers.push(f)
}
if (leftovers.length) throw new Error(`러시아어 참조가 남아 있습니다: ${leftovers.join(', ')}`)

fs.writeFileSync(path.join(root, 'ko-localize-report.txt'), report.join('\n') + (report.length ? '\n' : ''))
console.log(report.length ? `\n주의: 번역 보강이 필요한 항목 ${report.length}개 (ko-localize-report.txt)` : '\n번역 누락 없음')
