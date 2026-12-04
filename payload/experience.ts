import { IExperience } from '../component/experience/IExperience';

const experience: IExperience.Payload = {
  disable: false,
  disableTotalPeriod: true,
  list: [
    {
      title: 'TNH',
      position: 'DevOps',
      startedAt: '2024-03',
      descriptions: [
        '온프레미스 인프라의 자동화, 관측, 컨테이너 플랫폼과 DB 운영 도구를 설계하고 구축',
        '로그와 지표로 장애 원인을 좁히고 복구 과정을 기록. 네트워크 구성 개선안과 정보보호 심사에 필요한 점검 절차를 문서화',
      ],
      skillKeywords: ['Ansible', 'Kubernetes', 'VictoriaMetrics', 'Grafana', 'MariaDB', 'MCP'],
    },
    {
      title: 'TNH',
      position: 'Backend Developer',
      startedAt: '2024-01',
      endedAt: '2024-02',
      descriptions: ['진료 관리 솔루션 고객지원과 유지보수, 기능 개발'],
      skillKeywords: ['JavaScript', 'TypeScript', 'JQuery', 'Express.js', 'Koa.js'],
    },
  ],
};

export default experience;
