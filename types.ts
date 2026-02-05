
export interface Skill {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: number;
  role: string;
  company?: string;
  period: string;
  description: string;
  achievement: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  images: string[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
  images?: string[]; // Added support for multiple images
}

// Added missing CustomSection interface to resolve import error in DynamicSection.tsx
export interface CustomSection {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  image?: string;
  layout: 'left' | 'right';
}
