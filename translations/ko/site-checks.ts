import type { Message } from '../../i18n-types'
import type { en } from '../en/site-checks'

export const ko: Record<keyof typeof en, Message> = {
  'sites.title': '노드를 통한 URL 확인',
  'sites.hint': '코어가 선택한 노드를 통해 HEAD 요청을 보냅니다. RTT가 있다고 해서 페이지가 로드된다는 뜻은 아닙니다. 리디렉션, HTTP 상태, 페이지 내용은 반환되지 않습니다.',
  'sites.urls': 'URL을 한 줄에 하나씩(최대 5개)',
  'sites.nodes': '노드(최대 20개)',
  'sites.search': '노드 찾기',
  'sites.timeout': '타임아웃(ms)',
  'sites.start': '확인 실행',
  'sites.cancel': '확인 취소',
  'sites.clear': '선택 해제',
  'sites.selection': '선택됨: {count}/20',
  'sites.progress': '완료: {done}/{total}',
  'sites.done': 'RTT: {delay} ms',
  'sites.failed': 'RTT 결과 없음',
  'sites.cancelled': '취소됨',
  'sites.pending': '대기 중',
  'sites.running': '확인 중…',
  'sites.invalidUrls': '인증 정보가 없는 완전한 HTTP(S) URL을 한 줄에 하나씩 1~5개 입력하세요.',
  'sites.invalidNodes': '노드를 1~20개 선택하세요.',
  'sites.invalidTimeout': '100에서 30000 사이의 타임아웃(ms)을 입력하세요.',
  'sites.dns': 'DNS 및 관찰된 라우팅',
  'sites.dnsHint': 'DNS는 선택한 노드가 아니라 코어의 리졸버를 사용합니다. 아래 규칙은 패널이 관찰한 실제 연결에서 가져온 것이며, 이 HEAD 확인으로 라우팅을 예측할 수는 없습니다.',
  'sites.inspect': '이 도메인 살펴보기',
  'sites.node': '노드',
  'sites.empty': '테스트할 수 있는 노드가 없습니다.',
}
