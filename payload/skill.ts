import { ISkill } from '../component/skill/ISkill';

const skill: ISkill.Payload = {
  disable: false,
  skills: [
    {
      category: '인프라와 플랫폼',
      items: [
        { title: 'Ansible', level: 3 },
        { title: 'Kubernetes', level: 3 },
        { title: 'HAProxy / keepalived', level: 3 },
        { title: 'Helm', level: 2 },
        { title: 'Podman / Docker', level: 2 },
        { title: 'Linux / systemd', level: 2 },
      ],
    },
    {
      category: '관측과 데이터',
      items: [
        { title: 'VictoriaMetrics / Prometheus exporter', level: 3 },
        { title: 'Grafana', level: 3 },
        { title: 'Alertmanager', level: 3 },
        { title: 'MariaDB / ProxySQL', level: 2 },
        { title: 'PostgreSQL', level: 2 },
        { title: 'Redis', level: 2 },
        { title: 'OpenTelemetry', level: 2 },
      ],
    },
    {
      category: '개발과 AI 운영',
      items: [
        { title: 'JavaScript / Node.js', level: 3 },
        { title: 'LLM 에이전트 / MCP', level: 3 },
        { title: 'TypeScript', level: 1 },
        { title: 'Java', level: 1 },
        { title: 'Rust', level: 1 },
      ],
    },
    {
      category: 'AI와 개발·코드 검토',
      items: [
        { title: 'Go', level: 1 },
        { title: 'Python', level: 1 },
        { title: 'Shell', level: 1 },
      ],
    },
  ],
  legend:
    '3 설계 주도: 구조를 결정하고 AI 산출물의 결함을 바로잡습니다.\n2 구축·운영: 변경의 영향을 판단하고 결과를 검증합니다.\n1 활용: 연동·시험 또는 유지보수 경험이 있습니다.',
};

export default skill;
