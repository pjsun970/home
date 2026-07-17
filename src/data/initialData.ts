import { SiteSettings, PortfolioItem, Inquiry } from '../types';

export const defaultSettings: SiteSettings = {
  brandName: '홈피어때',
  heroTitle: '어떤 홈페이지든,\n당신이 꿈꾸는 그대로.',
  heroSubtitle: '세련된 감각의 맞춤형 UI/UX 디자인과 압도적인 기술력으로 비즈니스를 한 단계 끌어올리는 프리미엄 웹사이트 제작 전문 파트너.',
  heroCtaText: '무료 견적 상담받기',
  primaryColor: 'blue',
  customPrimaryHex: '#3b82f6',
  fontFamily: 'sans',
  heroBgUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80',
  phone: '02-1588-4242',
  email: 'contact@hompyeottae.com',
  address: '서울특별시 강남구 테헤란로 501, 메트로타워 15층'
};

export const defaultPortfolio: PortfolioItem[] = [
  {
    id: 'p-1',
    title: '아우라 코스메틱스 프리미엄 브랜드몰',
    category: 'commerce',
    client: '아우라 뷰티 코리아',
    year: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    description: '고급 화장품 브랜드의 감성을 극대화하기 위해 다크 모드 기반의 부드러운 패닝 애니메이션과 미니멀한 UI를 적용한 고감도 쇼핑몰입니다.',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Shopify'],
    link: '#demo-aura'
  },
  {
    id: 'p-2',
    title: '넥스트파이낸스 AI 자산관리 플랫폼',
    category: 'startup',
    client: '넥스트파이낸스',
    year: '2026',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    description: '실시간 데이터를 직관적으로 표현하는 데이터 시각화 차트와 어두운 네온 톤의 일렉트릭 블루 테마를 결합하여 전문성을 어필한 핀테크 솔루션입니다.',
    tags: ['React', 'D3.js', 'Tailwind CSS', 'Express'],
    link: '#demo-nextfinance'
  },
  {
    id: 'p-3',
    title: '아틀리에 오로라 건축설계사무소',
    category: 'corporate',
    client: '오로라 아키텍츠',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: '공간의 미학을 전하기 위해 고화질 포토 무한 그리드 레이아웃과 얇은 디테일의 아웃라인 타이포그래피를 적용한 감각적인 기업 웹사이트입니다.',
    tags: ['React', 'Vite', 'CSS Grid', 'SEO Optimized'],
    link: '#demo-aurora'
  },
  {
    id: 'p-4',
    title: '셰프 김도현의 다이닝 스토리',
    category: 'personal',
    client: '김도현 셰프',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
    description: '셰프의 요리 철학과 스토리텔링을 한 편의 매거진처럼 느낄 수 있도록 우아한 세리프 서체와 패럴랙스 스크롤을 활용해 풀어낸 개인 브랜딩 사이트입니다.',
    tags: ['HTML5', 'Tailwind CSS', 'Scroll Magic', 'Responsive'],
    link: '#demo-dining'
  }
];

export const defaultInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    name: '김태우',
    email: 'tw.kim@alphatech.io',
    phone: '010-9876-5432',
    purpose: '스타트업',
    budget: '1,000만원 ~ 2,000만원',
    details: '인공지능 기반의 영양제 추천 서비스 웹페이지와 랜딩페이지 제작을 희망합니다. 모바일 최적화가 완벽해야 하고, 세련된 네온 풍의 다크모드 디자인을 선호합니다.',
    createdAt: '2026-07-16 14:30',
    status: 'pending'
  },
  {
    id: 'inq-2',
    name: '이지현',
    email: 'jh_lee@maisonj.com',
    phone: '010-1234-5678',
    purpose: '쇼핑몰',
    budget: '2,000만원 이상',
    details: '여성 수제화 전문 패션 브랜드 쇼핑몰 리뉴얼 프로젝트입니다. 감각적인 룩북 기능과 부드러운 전환 효과가 필수입니다. 결제 연동 및 다국어 지원이 고려되어야 합니다.',
    createdAt: '2026-07-15 10:15',
    status: 'contacting'
  },
  {
    id: 'inq-3',
    name: '최민수',
    email: 'ms_choi@skylaw.co.kr',
    phone: '010-5555-8888',
    purpose: '기업 홍보',
    budget: '500만원 ~ 1,000만원',
    details: '법무법인 하늘의 공식 홈페이지 리빌딩을 기획하고 있습니다. 신뢰감을 줄 수 있는 깔끔한 블루 톤 디자인과 법률 상담 신청 기능, 변호사 소개 그리드가 필요합니다.',
    createdAt: '2026-07-13 16:45',
    status: 'completed'
  }
];
