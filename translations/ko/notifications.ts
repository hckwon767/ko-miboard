import type { Message } from '../../i18n-types'
import type { en } from '../en/notifications'

export const ko: Record<keyof typeof en, Message> = {
  'notifications.label': '알림',
  'notifications.close': '알림 닫기',
  'notifications.modeError': '라우팅 모드를 변경하지 못했습니다: {message}',
}
