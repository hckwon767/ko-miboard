import type { Message } from '../../i18n-types'
import type { en } from '../en/proxy-fallback'

export const ko: Record<keyof typeof en, Message> = {
  'proxyFallback.label': '그룹이 비어 있을 때',
  'proxyFallback.hint': '필터링 후 남은 노드가 없으면 코어가 이 출구를 사용합니다. 이 폴백이 현재 사용 중인지는 코어가 보고하지 않습니다.',
}
