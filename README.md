# 방현석 | DevOps 엔지니어 이력서

[웹 이력서 읽기](https://pangorithm.github.io/resume-nextjs/) · [GitHub 프로필](https://github.com/pangorithm) · [이메일](mailto:phs559800@gmail.com)

온프레미스 인프라를 운영하며 서버 설정과 배포를 자동화하고, 장애를 판단할 지표와 수집기를 직접 만듭니다. 이력서에는 알림 규칙 배포 시간을 29초에서 1초로 줄인 사례, 메트릭 조회용 MCP 서버와 운영 봇을 만든 경험, Kubernetes로 레거시 서비스를 옮길 때 내린 결정을 담았습니다.

## 내용 수정과 미리 보기

- `payload/introduce.ts`, `experience.ts`, `project.ts`, `skill.ts`: 자기소개, 경력, 프로젝트, 기술 역량
- `payload/profile.ts`, `payload/_global.ts`: 연락처와 검색·공유 미리 보기
- `package.json`의 `lastestUpdatedAt`: 이력서 기준일

이 저장소는 Next.js 10을 사용합니다. `.nvmrc`에 지정된 Node.js 16.20.2에서 실행하세요.

```sh
nvm use
npm ci
npm run dev
```

GitHub Pages용 파일은 `npm run export`로 생성합니다. 게시 대상은 `master` 브랜치의 `docs/`이므로, 내용을 수정하면 소스와 정적 파일을 함께 갱신합니다.

템플릿: [uyu423/resume-nextjs](https://github.com/uyu423/resume-nextjs) · [MIT 라이선스](./LICENSE)
