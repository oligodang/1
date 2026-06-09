export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'Backend' | 'Design' | 'Others';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link?: string;
  image?: string;
  year: string;
}

export interface GuestbookMessage {
  id: string;
  name: string;
  content: string;
  createdAt: string;
}

export interface ProfileData {
  name: string;
  role: string;
  bio: string;
  longBio: string;
  avatarUrl: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  strengths: string[];
  timeline: TimelineItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
}
