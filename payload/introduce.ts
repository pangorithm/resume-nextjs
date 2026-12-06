import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  contents: [
    '진료 관리 서비스의 예약 API와 DB 도구를 개발하면서 운영에 필요한 코드를 직접 쓰기 시작했습니다. 지금은 온프레미스 서버의 초기 설정부터 모니터링, 백업과 복구까지 담당합니다. 대시보드에 숫자가 떠도 원본 기록과 맞지 않으면 수집기와 쿼리부터 다시 살핍니다.',
    'AI 에이전트에는 먼저 지표를 읽고 원인 후보를 조사하는 일을 맡깁니다. 운영 환경을 변경할 때는 제가 대상과 복구 절차를 확인하고 승인합니다. 백업과 모의 실행을 거쳐 한 대씩 적용하고, 실측값으로 결과를 확인합니다. 나중에 같은 판단을 다시 내릴 수 있도록 현재 상태, 작업 절차, 변경 이력은 구분해 기록합니다.',
  ],
  sign: 'Pangorithm',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
