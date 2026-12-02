import type { Message } from '../../i18n-types'
import type { en } from '../en/proxy-preferences'

export const ko: Record<keyof typeof en, Message> = {
  'proxyTest.title': '전체 테스트 대상 그룹',
  'proxyTest.all': '모든 그룹',
  'proxyTest.selected': '선택한 그룹',
  'proxyTest.summaryAll': '모든 그룹과 노드',
  'proxyTest.summarySelected': '그룹 {count}개 선택됨',
  'proxyTest.hint': '전체 테스트에 적용됩니다. 개별 그룹 검사는 계속 사용할 수 있습니다. 이 서버에 저장됩니다.',
  'proxyTest.selectAll': '모두 선택',
  'proxyTest.selectNone': '선택 해제',
  'proxyTest.hidden': '숨김',
  'proxyTest.none': '일괄 테스트를 시작하려면 그룹을 하나 이상 선택하세요.',
  'proxyTest.memory': '이 세션에만 선택이 적용됩니다. 브라우저 저장소를 사용할 수 없습니다.',
  'proxyTest.ambiguous': '이 이름이 여러 구독에 존재합니다. 안정성 검사에서 프로바이더를 선택하거나 프로바이더 화면에서 자세한 내용을 확인하세요. 그룹 검사는 코어가 처리합니다.',
  'proxyTest.ambiguousShort': '프로바이더 여러 개',
}
