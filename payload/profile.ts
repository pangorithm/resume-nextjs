import { faEnvelope, faPen } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

import { IProfile } from '../component/profile/IProfile';
import image from '../asset/pangHS.jpg';

const profile: IProfile.Payload = {
  disable: false,

  image,
  name: {
    title: '방현석',
    small: '(pangorithm)',
  },
  contact: [
    {
      title: 'phs559800@gmail.com',
      link: 'mailto:phs559800@gmail.com',
      icon: faEnvelope,
    },
    {
      link: 'https://github.com/pangorithm',
      icon: faGithub,
    },
    {
      title: '기술 블로그',
      link: 'https://dewtide.tistory.com/',
      icon: faPen,
    },
  ],
  notice: {
    title: 'DevOps 엔지니어 · 인프라 자동화와 관측 시스템 설계',
  },
};

export default profile;
