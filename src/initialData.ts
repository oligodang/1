import { ProfileData } from './types';

export const INITIAL_PROFILE_DATA: ProfileData = {
  name: "김지민 (Jimin Kim)",
  role: "Frontend Developer & UI/UX Designer",
  bio: "사용자 중심의 가치를 더하는 인터랙티브 웹 개발자입니다. 복잡한 문제를 직관적이고 아름다운 화면으로 구현하는 일에 열정을 쏟아냅니다.",
  longBio: "안녕하세요! 끊임없이 변화하는 웹 에코시스템 속에서 실용적이고 우아한 유저 경험을 창조하는 개발자 김지민입니다. 디자인 시스템 구축, 애니메이션 동작 원리의 시각화, 그리고 컴포넌트의 모듈화 및 최적화에 강점을 가지고 있습니다. 기술은 사용자의 삶을 긍정적으로 확장하는 도구여야 한다고 믿습니다.",
  avatarUrl: "", // We can handle custom gradient as fallback, or let user upload
  location: "Seoul, Republic of Korea",
  email: "jimin.dev@example.com",
  github: "github.com/jimindev",
  linkedin: "linkedin.com/in/jimindev",
  strengths: ["세심한 마감 디테일", "디자인과 개발의 유기적 협업", "빠른 기술 습득력", "원활한 다방면 커뮤니케이션"],
  timeline: [
    {
      id: "t1",
      year: "2024 - 현재",
      title: "프리랜서 및 오픈소스 기여자",
      description: "다양한 스타트업의 웹 솔루션 리브랜딩 작업을 수행하였으며, 오픈소스 컴포넌트 라이브러리 개발에 활발히 참여하고 있습니다."
    },
    {
      id: "t2",
      year: "2022 - 2024",
      title: "디지털 휴먼 랩 프론트엔드 연구원",
      description: "인공지능 아바타 피팅 시스템의 인터페이스 웹 고도화를 맡아 뛰어난 속도의 마운트 렌더링을 실현했습니다."
    },
    {
      id: "t3",
      year: "2019 - 2022",
      title: "미디어 아키텍처 졸업생",
      description: "인터랙티브 테크놀로지와 디바이스 간 통신을 실험하는 다양한 예술 기술 융합 프로젝트들을 전담 수행했습니다."
    }
  ],
  skills: [
    { id: "s1", name: "React", level: 95, category: "Frontend" },
    { id: "s2", name: "TypeScript", level: 90, category: "Frontend" },
    { id: "s3", name: "Tailwind CSS", level: 95, category: "Frontend" },
    { id: "s4", name: "Next.js", level: 85, category: "Frontend" },
    { id: "s5", name: "Node.js (Express)", level: 75, category: "Backend" },
    { id: "s6", name: "Firebase (Firestore)", level: 80, category: "Backend" },
    { id: "s7", name: "Figma (UI Design)", level: 90, category: "Design" },
    { id: "s8", name: "Motion (Animation)", level: 88, category: "Design" },
    { id: "s9", name: "Git", level: 92, category: "Others" }
  ],
  projects: [
    {
      id: "p1",
      title: "Mindful Space (명상 & 무드 조절 플랫폼)",
      description: "인공 휴식을 위한 디크리에이티브 오디오 캔버스 시스템. 슬라이더를 통해 자연 주파수와 호흡 리듬을 제어할 수 있습니다.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Motion"],
      year: "2024",
      image: "mindful_space"
    },
    {
      id: "p2",
      title: "Insight Analytics (반응형 비즈니스 대시보드)",
      description: "원형 차트, 바 차트, 파형 그래프 등을 활용한 실시간 기업 인프라 관리 웹 어플리케이션.",
      tech: ["React", "D3.js", "Recharts", "Tailwind CSS"],
      year: "2023",
      image: "insight_analytics"
    },
    {
      id: "p3",
      title: "Aura Spatial Design (3D 쇼룸 가상 배치기)",
      description: "가상 침실 가구 및 오프라인 공간 배치를 2.5D 및 3D 뷰포트를 통해 마우스 드래그로 조절하는 인터랙티브 퍼니처 숍.",
      tech: ["React", "Three.js", "Tailwind CSS"],
      year: "2023",
      image: "aura_space"
    }
  ]
};
