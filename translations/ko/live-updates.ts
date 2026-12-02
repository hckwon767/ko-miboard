import type { Message } from '../../i18n-types'
import type { en } from '../en/live-updates'

export const ko: Record<keyof typeof en, Message> = {
  'liveUpdates.title': '실시간 업데이트',
  'liveUpdates.mode': '백그라운드 수집',
  'liveUpdates.realtime': '지속',
  'liveUpdates.eco': '절전',
  'liveUpdates.hint': '모든 페이지의 트래픽, 연결, 코어 메모리에 적용됩니다',
  'liveUpdates.realtimeHint': '이 브라우저 탭이 열려 있는 동안 백그라운드에서도 계속 수집합니다',
  'liveUpdates.ecoHint': '이 탭이 숨겨져 있는 동안 수집을 일시정지합니다. 돌아오면 다시 시작하며 기록에 공백이 생깁니다. 일시정지 중에 시작하고 끝난 연결은 기록할 수 없습니다',
  'liveUpdates.memory': '이 세션에 적용되었습니다. 브라우저 저장소를 사용할 수 없습니다',
  'liveUpdates.paused': '절전 모드: 이 탭이 숨겨져 있는 동안 수집이 일시정지됩니다',
  'liveUpdates.reconnecting': '실시간 업데이트를 복구하는 중입니다. 새 데이터가 도착하기 전까지 값은 스냅샷으로 유지됩니다',
  'liveUpdates.gap': '이 세션에는 관찰 공백이 있습니다. 일시정지 중의 트래픽은 복원되지 않으며, 연결 합계에는 공백 동안 전송된 바이트가 포함될 수 있습니다',
  'liveUpdates.dismiss': '관찰 공백 알림 닫기',
}
