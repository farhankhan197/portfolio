import { JSX } from "react";

export interface Skill {
  name: string;
  icon?: JSX.Element;
  iconName?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon?: JSX.Element;
  iconName?: string;
}

export interface WorkExperience {
  company: string;
  logo: string;
  jobTitle: string;
  duration: string;
  url: string;
  employmentType?: string;
  location?: string;
  description?: string;
  highlights?: string[];
  techStack?: string[];
}

export interface Project {
  title: string;
  description: string;
  url: string;
  githubUrl?: string;
  image: string;
  techStack?: string[];
  highlights?: string[];
}

export interface NavItem {
  name: string;
  path: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  score: string;
  duration: string;
  location: string;
}

export interface SkillCategory {
  category: string;
  list: string[];
}
