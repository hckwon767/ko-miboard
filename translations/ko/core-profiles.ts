import type { Message } from '../../i18n-types'
import type { en } from '../en/core-profiles'

export const ko: Record<keyof typeof en, Message> = {
  'coreProfiles.title': '메모리 프로필',
  'coreProfiles.hint': 'Go pprof로 분석할 스냅샷을 내려받습니다. 코어가 디버그 로깅으로 시작된 경우에만 사용할 수 있으며, 내려받아도 코어 설정은 바뀌지 않습니다.',
  'coreProfiles.heap': '힙 내려받기',
  'coreProfiles.allocs': '할당 내려받기',
  'coreProfiles.busy': '내려받는 중…',
  'coreProfiles.saved': '프로필을 내려받았습니다 · {size}',
  'coreProfiles.unsupported': '프로필을 사용할 수 없습니다. 코어가 pprof를 지원하고 log-level: debug로 시작되어야 합니다.',
  'coreProfiles.unauthorized': '코어가 이 프로필에 대한 접근을 거부했습니다. 연결 인증 정보를 확인하세요.',
  'coreProfiles.network': '프로필을 내려받지 못했습니다. 연결과 CORS 설정을 확인하세요.',
  'coreProfiles.timeout': '프로필 다운로드 시간이 초과되었습니다. 다시 시도하세요.',
  'coreProfiles.invalid': '코어가 지원되지 않는 프로필 형식을 반환했습니다.',
  'coreProfiles.tooLarge': '프로필이 다운로드 한도인 32 MB를 초과합니다.',
  'coreProfiles.http': '코어가 프로필을 제공하지 못했습니다. 다시 시도하세요.',
}
