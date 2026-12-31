export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  imageGradient: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  projects: string[];
  tech: string[];
  current: boolean;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
  category: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  color: string;
  certificateUrl?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
