export interface Profile {
  name: string;
  tagline: string;
  location: string;
  school: string;
  email: string;
  phone: string;
  social: {
    github: string;
    linkedin: string;
    notion: string;
    velog: string;
    naverBlog: string;
  };
  heroLede: string;
  heroTitle: string;
  heroSubtitle: string;
  about: string;
  highlights: { value: string; label: string }[];
}

export const profile: Profile = {
  name: '위재성',
  tagline: '프론트엔드 개발자',
  location: '경북,포항',
  school: '경북소프트웨어 마이스터 고등학교 (GBSW)',
  email: 'jaeseongwi48@gmail.com',
  phone: '010-4629-0813',
  social: {
    github: 'https://github.com/jaeseong09',
    linkedin: 'https://www.linkedin.com/in/jaeseongwi/',
    notion: 'https://evergreen-hare-fdb.notion.site/8a559a02a5018392a96c015ffe9623a2',
    velog: 'https://velog.io/@wijaeseong/posts',
    naverBlog: 'https://blog.naver.com/cadoim',
  },
  heroLede:
    '사용자 경험을 고민하고,\n안정적인 서비스를 만듭니다.',
  heroTitle: '프론트엔드 개발자\n위재성입니다.',
  heroSubtitle:
    'React · TypeScript로 서비스를 만들고, 팀 프로젝트와 전시에서 만난 사용자의 의견을 다음 개발에 연결합니다.',
  about:
    'React · TypeScript로 화면을 구현하고, 직접 만든 백엔드 설정 도구 Nanuk을 npm에 공개해 운영하고 있습니다. 키키랩과 메가존클라우드 인턴십에서 실무 프로젝트에 참여했고, 해커톤과 전시에서 받은 사용자 의견을 다음 개발에 연결합니다.\n\n경북소프트웨어마이스터고등학교에 재학 중이며, 학생회장과 A-end 백엔드 교육 담당으로 활동합니다. 이음 컨퍼런스에서는 개발하며 배운 내용을 나누고 있습니다.',
  highlights: [
    { value: '3,197', label: 'Nanuk npm 누적 다운로드 · 2026.12 기준' },
    { value: '인턴 2회', label: '메가존클라우드 웹 개발 · 키키랩 프론트엔드' },
    { value: '최우수상', label: '경북 SWgo 해커톤 · 피싱 예방 훈련 서비스' },
  ],
};
