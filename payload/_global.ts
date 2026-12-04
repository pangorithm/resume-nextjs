import favicon from '../asset/favicon.ico';
import previewImage from '../asset/pangHS.jpg';
import { IGlobal } from '../component/common/IGlobal';
import { homepage } from '../package.json';

const title = '방현석(pangorithm) | DevOps 엔지니어 이력서';
const description =
  '온프레미스 서버 자동화, 관측 지표 검증, Kubernetes 이관을 담당한 방현석의 이력서입니다. MCP 기반 운영 봇의 설계와 AI가 제안한 변경을 검증하는 방식을 소개합니다.';

export const _global: IGlobal.Payload = {
  favicon,
  headTitle: title,
  seo: {
    title,
    description,
    canonical: `${homepage}/`,
    openGraph: {
      title,
      description,
      url: `${homepage}/`,
      locale: 'ko_KR',
      images: [
        {
          url: new URL(previewImage, homepage).href,
          alt: '방현석 프로필 사진',
        },
      ],
      type: 'profile',
      profile: {
        firstName: '현석',
        lastName: '방',
        username: 'pangorithm',
      },
    },
  },
};
