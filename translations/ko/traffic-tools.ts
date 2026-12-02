import type { Message } from '../../i18n-types'
import type { en } from '../en/traffic-tools'

export const ko: Record<keyof typeof en, Message> = {
  'traffic.export': '도메인 내보내기',
  'traffic.exportHint': 'TXT · 전체 선택 범위의 고유 도메인 {count}개',
  'traffic.exportError': '도메인 목록을 내려받지 못했습니다',
  'traffic.inbounds': '인바운드 트래픽',
  'traffic.groupBy': '인바운드 트래픽 그룹 기준',
  'traffic.byInbound': '인바운드',
  'traffic.byProtocol': '프로토콜',
  'traffic.byUser': '사용자',
  'traffic.search': '인바운드, 사용자, 프로토콜, 기기 또는 도메인',
  'traffic.unknownInbound': '알 수 없는 인바운드',
  'traffic.unknownProtocol': '알 수 없는 프로토콜',
  'traffic.unknownUser': '사용자가 보고되지 않음',
  'traffic.typeOnly': '{type} · 이름 없는 인바운드',
  'traffic.sourceDevices': '출발지 기기',
  'traffic.inboundHint': '관찰된 세션 트래픽입니다. 사용자 이름은 인바운드별로 구분되며, 이름이 없으면 알 수 없음으로 남습니다. TCP/UDP는 프록시 프로토콜이 아니라 연결의 전송 방식을 나타냅니다.',
}
