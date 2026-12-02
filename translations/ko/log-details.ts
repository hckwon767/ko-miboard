import type { Message } from '../../i18n-types'
import type { en } from '../en/log-details'

export const ko: Record<keyof typeof en, Message> = {
  'logDetails.search': '메시지 및 필드 검색',
  'logDetails.searchIn': '검색 범위',
  'logDetails.allFields': '메시지 및 모든 필드',
  'logDetails.coreTime': '코어 시각',
  'logDetails.receivedAt': '이 브라우저가 수신한 시각',
  'logDetails.timeHint': '코어가 제공하면 코어의 시각을, 그렇지 않으면 브라우저가 수신한 시각을 표시합니다',
  'logDetails.levelHint': '이 로그 구독의 최소 수준',
  'logDetails.structured': '구조화된 로그',
  'logDetails.legacy': '텍스트 로그 · 코어 시각 없음',
  'logDetails.connecting': '로그 스트림에 연결하는 중',
  'logDetails.offline': '로그 스트림 오프라인 · 다시 연결하는 중',
  'logDetails.fields': '이벤트 필드',
  'logDetails.noFields': '코어가 이 이벤트의 추가 필드를 제공하지 않았습니다',
  'logDetails.noMatches': '검색과 일치하는 이벤트가 없습니다',
  'logDetails.details': '이벤트 상세',
}
