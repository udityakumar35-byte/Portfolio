export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  accentColor?: string;
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
    description?: string;
  }[];
}

export interface ExperienceItem {
  period: string;
  title: string;
  institution: string;
  roleType: string;
  description: string;
  highlights: string[];
  techStack?: string[];
}

export interface StatItem {
  value: string;
  label: string;
  subtext: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  period?: string;
  skills: string[];
  description: string;
  postUrl?: string;
}

