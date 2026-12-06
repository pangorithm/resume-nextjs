import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: '운영 에이전트 기반 운영과 장애 대응',
      startedAt: '2026-11',
      category: '업무',
      where: 'TNH',
      descriptions: [
        {
          content: '개인 운영 기록 저장소',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '개인 업무용 저장소를 현재 상태·절차·이력으로 나눠 설계하고, 인벤토리 경량 DB·서버 연결 탐색·서버 문서 423개 생성 도구를 만듦. 변경 33건·장애 14건을 기록',
            },
          ],
        },
        {
          content: '장애 대응',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '업데이트 서버 504(경로 누락), 문자 발송 11시간 중단, 시크릿 저장소 데이터 유실 등 장애 14건의 원인을 로그·지표로 규명하고 복구',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '승인과 설계 결정은 직접 하고, 조회·진단·계획서 작성은 AI 에이전트가 맡음. 이를 위한 운영 에이전트 지침(약 300줄)을 직접 작성',
            },
            {
              content:
                '장애 원인 판정과 재발 방지 방향은 직접 정하고, 타임라인 정리와 근거 수집은 AI 에이전트가 맡음',
            },
            {
              content: 'AI의 실수(비밀값 출력 5건 등)를 기록하고 통제 장치를 보강',
            },
          ],
        },
      ],
    },
    {
      title: '컨테이너 플랫폼 구축과 서비스 이전',
      startedAt: '2026-10',
      category: '업무',
      where: 'TNH',
      descriptions: [
        {
          content: 'Kubernetes 플랫폼 구축',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '네트워크·로드밸런서·스토리지·관측성 결정을 문서로 남긴 뒤 설치를 자동화하고, 암호화 스냅샷 백업과 복원 가이드를 작성',
            },
          ],
        },
        {
          content: '레거시 서비스 이관',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '사용 기록으로 쓰기 여부를 판정해 미사용 앱과 빈 DB 7개를 이관에서 제외하고, 공용 Helm 차트 기반 배포 도구로 전환',
            },
          ],
        },
        {
          content: '응용 서비스 구조 단위 표준화',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '게이트웨이 라우팅·앱 노드·DB 쓰기 1/읽기 복제 2·네트워크 정책·구조별 시크릿 격리를 담은 템플릿을 만들고, 단계 스위치로 기존 단위를 무중단 이전',
            },
          ],
        },
        {
          content: '배포 경로 일원화와 취약점 대응',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '구조별 순차 배포 워크플로와 신규 서비스 2종의 중앙 빌드·CI를 구성. 이미지 검사에서 Critical 취약점 15건을 찾아 배포를 보류하고, 조치된 버전으로 단계별 배포',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '이름 체계·정적 파일 서빙 주체 같은 설계는 직접 정하고, 템플릿·플레이북·계획서 작성과 모의 실행은 AI 에이전트가 맡음. 모의 실행에서 YAML 불리언 해석 실패 등 결함을 잡아냄',
            },
          ],
        },
      ],
    },
    {
      title: 'Shared Space 일정·장소 공유 앱',
      startedAt: '2026-09',
      category: '개인',
      where: 'pangorithm-org',
      descriptions: [
        {
          content: '앱과 조회 전용 웹 (비공개)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'Tauri v2·SolidJS로 Windows·Android 앱과 조회 전용 웹을 만들고, Google·Kakao 로그인, 공유 공간의 일정·장소·메모, 캘린더 일정 선택 공유, 공간 테마를 구현. 갱신 토큰은 OS 보안 저장소에만 보관하며, 운영 서버에 배포해 앱 스토어에는 게시하지 않고 개인적으로 사용 중',
            },
            {
              content: '설치 파일 깃허브',
              href: 'https://github.com/pangorithm-org/shared-space-downloads',
            },
          ],
        },
        {
          content: '공통 인증과 서비스 백엔드 (비공개)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'Rust(Axum)로 여러 앱이 함께 쓰는 공통 인증·알림 서비스(Ed25519 JWT, 회전형 갱신 세션)와 Shared Space 백엔드를 나눠 개발하고, 서비스별 PostgreSQL DB를 분리',
            },
          ],
        },
        {
          content: '배포 (비공개)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '이미지 빌드와 Ansible 배포 정의를 별도 저장소로 모아 홈 서버에 테스트·운영 환경을 분리 배포. 스키마 호환성 검토 표시가 없는 이미지는 배포를 거부하고, 실패 시 이전 컨테이너로 복원',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '서비스 경계·보안 정책·배포 승인 기준은 직접 정하고, 구현·테스트·배포 문서화는 AI 에이전트가 맡음 (4개 저장소 커밋 493건 중 369건 AI 공동 작성)',
            },
          ],
        },
      ],
    },
    {
      title: '서버 표준화와 정보보호 대응',
      startedAt: '2026-08',
      category: '업무',
      where: 'TNH',
      descriptions: [
        {
          content: '서버 공통 초기화 자동화',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '자산대장을 통합해 서버 527대를 관리 대상으로 편입. Ansible로 시간 동기화·인증 등록·접속 방식을 표준화하고, root 접속이 막힌 16대와 구형 OS까지 지원',
            },
          ],
        },
        {
          content: '정보보호 인증 대응',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '보안 에이전트와 감사 규칙 배포, sudoers 일괄 조치, 서비스 포트·방화벽 현황 자동 보고, 심사 증적 수집 런북 작성. LB 접근 로그를 보안 로그 수집에 편입',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '보안 로그 수집의 적용 시각과 제외 대상은 직접 정하고, 부하 추정·플레이북 수정·계획서 작성·대수별 적용은 AI 에이전트가 맡음',
            },
          ],
        },
      ],
    },
    {
      title: 'TSP 게임 개발 기반',
      startedAt: '2026-08',
      endedAt: '2026-09',
      category: '개인',
      where: 'pangorithm',
      descriptions: [
        {
          content: '게임 템플릿',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'Tauri v2·SolidJS·Phaser 기반 데스크톱·모바일 게임 템플릿을 만들고, 네트워크 연결은 Rust 네이티브 계층이 맡도록 경계를 정함. Chromium·WebKit E2E와 번들 크기·의존성 감사 CI를 구성',
            },
            {
              content: '템플릿 깃허브',
              href: 'https://github.com/pangorithm/TSP-template',
            },
          ],
        },
        {
          content: '공통 백엔드',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'Rust(Axum) 백엔드에 게임별 데이터 격리, 게스트 인증과 refresh token 재사용 감지, revision 기반 저장 슬롯, 분산 WebSocket 전달을 구현',
            },
            {
              content: '백엔드 깃허브',
              href: 'https://github.com/pangorithm/TSP-backend',
            },
            {
              content: '저장소 간 호환성 정책·통합 CI 깃허브',
              href: 'https://github.com/pangorithm/TSP-platform',
            },
          ],
        },
        {
          content: 'Bastion Gambit (비공개)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '템플릿으로 체스에서 착안한 전술 디펜스 게임을 시작해 계산 엔진·결정적 전투 준비·Phaser 전장 화면을 구현',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '아키텍처 경계와 품질 기준은 직접 정하고, 구현·E2E 테스트·CI 구성은 AI 에이전트가 맡음 (4개 저장소 커밋 203건 중 194건 AI 공동 작성)',
            },
          ],
        },
      ],
    },
    {
      title: '운영 관리 에이전트',
      startedAt: '2026-07',
      endedAt: '2026-09',
      category: '업무',
      where: 'TNH',
      descriptions: [
        {
          content: 'DB 덤프 백업 에이전트',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'Go 기반 에이전트를 설계해 테이블 잠금과 복제 정지를 줄이고 운영 대상 6곳에서 무중단 백업에 성공. 백업·존재 검증·정리를 정기 워크플로로 자동화',
            },
          ],
        },
        {
          content: '메시지 발송 관측 수집기',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'Go 기반 수집기를 설계하고, 발송 실적을 3.8~10.4% 부풀리던 중복 조인을 찾아 고쳐, 노드별 미접수 여부를 확인할 수 있게 개선',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '저장 정책·판정 기준 같은 스펙은 직접 정하고, 구현은 AI 에이전트가 맡음 (커밋 117건 중 110건 AI 공동 작성). 실제 DB 시험 실행과 원본 대조로 스냅샷 오선택·집계 중복 같은 AI 코드의 결함을 찾아 고침',
            },
          ],
        },
      ],
    },
    {
      title: '통합 모니터링과 AI 조회 봇',
      startedAt: '2026-06',
      category: '업무',
      where: 'TNH',
      descriptions: [
        {
          content: '통합 모니터링 플랫폼',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'VictoriaMetrics 기반 수집·알림·대시보드를 설계하고 알림 심각도를 X.733 기준 4단계로 표준화. 알림 규칙 배포 시간을 29초에서 1초로 단축',
            },
          ],
        },
        {
          content: '운영 지표를 조회하는 AI 봇',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '지표 조회용 MCP 서버를 개발해 자체 호스팅 LLM 기반 팀 메신저 봇에 연결하고, 질문을 분배하는 에이전트와 지표를 조회하는 에이전트의 역할을 분리',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '라벨 체계와 등록 규칙은 에이전트 작업 지침으로 직접 정하고, 알림 규칙·대시보드 작성은 AI 에이전트가 맡음. 임계값을 실측으로 검증해 상시 오탐과 고장 난 멈춤 알림을 찾아냄',
            },
          ],
        },
      ],
    },
    {
      title: '데이터 기반 전략 검증 데몬',
      startedAt: '2026-05',
      category: '개인',
      where: 'pangorithm',
      descriptions: [
        {
          content: '가상자산 매매 전략 모의 검증 (비공개)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'Rust로 업비트·빗썸 공개 시세를 수집하고, 거래비용과 운영비를 뺀 월평균 수익률로 현물 전략을 비교하는 모의매매 데몬을 개발. 실제 주문은 제출하지 않음',
            },
            {
              content:
                'Podman Compose와 systemd로 상시 운영하며, 시장 기록 SQLite 저널을 총량 상한 안에서 회전하도록 개선 (커밋 406건)',
            },
          ],
        },
        {
          content: '로또·연금복권 당첨 기록과 예측 검증 (2026-11)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '로또 6/45 1,251회와 연금복권 당첨 결과, 추첨·운영 변경 이력을 출처와 함께 SQLite로 정리. Rust 데몬으로 과거 회차를 재생해 예측 티켓의 적중률을 무작위 5장과 비교',
            },
            {
              content: '프로젝트 깃허브',
              href: 'https://github.com/pangorithm/lotto',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '전략 비교 기준·위험 한도·검증 방법은 직접 정하고, 데이터 수집·구현·테스트·운영 기록은 AI 에이전트가 맡음 (커밋 427건 중 353건 AI 공동 작성)',
            },
          ],
        },
      ],
    },
    {
      title: 'Aire 소그룹 메신저',
      startedAt: '2026-04',
      endedAt: '2026-05',
      category: '개인',
      where: 'pangorithm',
      descriptions: [
        {
          content:
            'Rust(Tauri·Axum·Tonic)와 SolidJS로 클라이언트·REST API·gRPC·WebSocket을 6개 저장소로 나눠 개발. 인증과 DB 접근은 gRPC 서비스 한곳으로 모음',
        },
        {
          content:
            'WebSocket 서버가 Redis Streams로 받은 메시지를 gRPC로 저장하게 하고, 멀티 디바이스 세션·세션 검증·Flyway 마이그레이션을 적용 (비공개, 커밋 300여 건)',
        },
        {
          content:
            'AI 활용: 서비스 컨셉·저장소 구조·라이선스 전략은 개발 지침 문서로 직접 정하고, 구현은 AI 에이전트가 맡음',
        },
      ],
    },
    {
      title: '자체 호스팅 홈 서버 운영',
      startedAt: '2026-01',
      category: '개인',
      where: 'pangorithm',
      descriptions: [
        {
          content:
            'Rootless Podman과 systemd로 Gitea·HAProxy·nginx·PostgreSQL·Grafana·Immich·Open WebUI 등 자체 호스팅 서비스를 5개 묶음으로 나눠 운영 (비공개, 커밋 123건)',
        },
        {
          content:
            '운영 계정에는 서비스별 시작·중지·상태 확인만 허용하는 sudo 규칙을 두고, 보안 점검 결과를 문서로 관리',
        },
        {
          content:
            'AI 활용: 서비스 구성과 보안 원칙은 직접 정하고, Compose 작성과 서비스 업그레이드는 AI 에이전트가 맡음 (커밋 123건 중 82건 AI 공동 작성)',
        },
      ],
    },
    {
      title: 'Minecraft-BDS',
      startedAt: '2025-05',
      endedAt: '2025-08',
      category: '개인',
      where: 'pangorithm',
      descriptions: [
        {
          content:
            'JavaScript로 전용 서버에 명령을 보내고 Rust와 gRPC로 게임 이벤트를 처리. 현재 운영 중단',
        },
        {
          content: '프록시 깃허브',
          href: 'https://github.com/pangorithm/BDS-proxy',
        },
        {
          content: 'gRPC 서버 깃허브',
          href: 'https://github.com/pangorithm/BDS-gRPC',
        },
      ],
    },
    {
      title: '홈 AI 서버 구축과 개인 AI 에이전트 운영',
      startedAt: '2025-03',
      category: '개인',
      where: 'pangorithm',
      descriptions: [
        {
          content: '로컬 LLM 추론 서버',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '16GB GPU 2장을 단 소비자 PC에서 Windows 네이티브 llama.cpp로 Qwen4-35B-A3B(Q4_K_M)를 128K 컨텍스트로 서빙하고 Windows 로그인 시 자동 시작. 이전 기본인 Strata(Qwen3.8-Flash-Next)는 수동 전환용으로 유지',
            },
            {
              content:
                'OpenAI 호환 API의 엔드포인트와 모델 별칭을 고정해 클라이언트 설정 변경 없이 런타임을 교체. 코딩 도구는 클라우드 GPT 장애·사용량 한도 시 로컬 모델로 전환하되, 컨텍스트 한도를 넘는 요청은 전환을 차단',
            },
          ],
        },
        {
          content: '실측 기반 런타임·컨텍스트 선택',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '기존 Strata 구성과 Qwen4-35B-A3B(llama.cpp)를 같은 PC에서 비교해 첫 토큰 4.36초 → 1.58초, 생성 44.0 → 59.6 tok/s를 확인 (입력 약 4.1K·출력 256토큰 3회 중앙값, 모델·런타임·구성이 모두 다른 시스템 비교). 코딩·에이전트 성능과 가용 RAM을 우선해 Qwen4를 기본으로 전환',
            },
            {
              content:
                '96K와 128K를 따로 실측해 같은 73,742토큰 입력의 첫 응답이 22.1초와 22.9초로 차이가 작은 것을 확인하고 128K를 채택',
            },
          ],
        },
        {
          content: 'OpenClaw 에이전트 게이트웨이 (2026-03 ~)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'OpenClaw를 rootless Podman으로 배포해 Telegram·Slack에서 쓰고, 클라우드 GPT 실패 시 로컬 추론 서버로 넘어가도록 구성. 조사 결과는 Obsidian 볼트에 정리해 Quartz로 게시',
            },
            {
              content: '지식 보관소 깃허브',
              href: 'https://github.com/pangorithm/MyAuxiliaryStorage',
            },
          ],
        },
        {
          content: 'AI 활용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '구성 방향과 모델 선택은 직접 정하고, 설정 작성·버전 업그레이드·운영 문서화는 AI 에이전트가 맡음 (비공개, AI 스택 커밋 30건 중 15건 AI 공동 작성)',
            },
          ],
        },
      ],
    },
    {
      title: 'DB 운영 도구 개발',
      startedAt: '2024-09',
      endedAt: '2026-09',
      category: '업무',
      where: 'TNH',
      descriptions: [
        {
          content: '다중 DB 동기화 도구',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '여러 DB에 같은 스키마와 쿼리를 일괄 적용하는 도구를 개발하고 연결 풀·타임아웃·감사 로그를 구성',
            },
          ],
        },
        {
          content: '시험 DB 자동 구성',
          weight: 'MEDIUM',
          descriptions: [{ content: '운영과 같은 구조의 시험 DB 생성과 갱신을 자동화' }],
        },
        {
          content: '서버별 DB 접속정보 자동 구성',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: 'Vault 에이전트 템플릿으로 각 서버에 필요한 DB 접속정보를 생성하도록 자동화',
            },
          ],
        },
      ],
    },
    {
      title: '진료 관리 솔루션 기능 개발',
      startedAt: '2024-01',
      endedAt: '2025-03',
      category: '업무',
      where: 'TNH',
      descriptions: [
        {
          content:
            '예약 API에 상태 반환과 발송 시각 설정을 반영하고, 자격별 본인부담금 산정 오류를 수정',
        },
      ],
    },
    {
      title: 'SNS 서비스 플랫폼 개발',
      startedAt: '2023-10',
      endedAt: '2023-10',
      category: '교육',
      where: '네이버클라우드 AIaaS 개발자 과정 7기',
      descriptions: [
        {
          content:
            '팀장으로 API와 데이터 모델을 설계하고 웹 푸시 알림과 실시간 채팅 번역을 구현. 개발 일정 조율과 클라우드 배포를 담당',
        },
        {
          content: '프로젝트 상세 설명',
          href:
            'https://ncamp.magicecole.com/Home/Project/023ef993-a000-40b8-8cfa-0c1d9b19299c?page=1&groupId=0',
        },
        {
          content: '프로젝트 깃허브',
          href: 'https://github.com/NC7-1st-TeamProject-1st-Team/2nd-sns-notification-system',
        },
      ],
    },
    {
      title: '웹 커뮤니티 개발',
      startedAt: '2023-01',
      endedAt: '2023-03',
      category: '개인',
      where: 'pangorithm',
      descriptions: [
        {
          content: 'React와 Redux로 커뮤니티 화면을 만들고 Koa와 Socket.io로 백엔드를 구현',
        },
        {
          content: '프로젝트 깃허브',
          href: 'https://github.com/pangorithm/MFWP',
        },
      ],
    },
  ],
};

export default project;
