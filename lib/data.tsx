import { Skill, SocialLink, WorkExperience, Project, NavItem, SkillCategory } from "./types";
import GithubIcon from "@/components/GithubIcon";
import LinkedinIcon from "@/components/LinkedinIcon";
import TwitterIcon from "@/components/TwitterIcon";
import LeetCodeIcon from "@/components/LeetcodeIcon";
import { Instagram, FileText } from "lucide-react";

export const getSocialIcon = (iconName?: string) => {
  switch (iconName) {
    case "github": return <GithubIcon className="h-5 w-5" />;
    case "twitter": return <TwitterIcon className="h-5 w-5" />;
    case "leetcode": return <LeetCodeIcon className="h-5 w-5" />;
    case "linkedin": return <LinkedinIcon className="h-5 w-5" />;
    case "instagram": return <Instagram className="h-5 w-5" />;
    case "resume": return <FileText className="h-5 w-5" />;
    default: return null;
  }
};

export const getSkillIcon = (skillName?: string) => {
  return <GithubIcon className="h-5 w-5" />;
};

export const navItems: NavItem[] = [
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Contact", path: "/contact" },
];

export const skills: Skill[] = [
  { name: "Javascript", iconName: "javascript" },
  { name: "TypeScript", iconName: "typescript" },
  { name: "Python", iconName: "python" },
  { name: "React", iconName: "react" },
  { name: "Next.js", iconName: "nextjs" },
  { name: "Tailwind CSS", iconName: "tailwind" },
  { name: "Node.js", iconName: "nodejs" },
  { name: "Express", iconName: "express" },
  { name: "MongoDB", iconName: "mongodb" },
  { name: "PostgreSQL", iconName: "postgresql" },
  { name: "Linux", iconName: "linux" },
  { name: "Web Design", iconName: "webdesign" },
];

export const projects: Project[] = [
  {
    title: "Ghost",
    description: "AI source attribution and final PR diff enforcement for open source projects.",
    url: "https://ghost.farhankhan.site",
    image: "/images/ghost-site.png",
    techStack: ["Next.js", "C++", "Git"],
  },
  {
    title: "Retail Radar",
    description: "Retail inventory and operations management dashboard for modern retailers.",
    url: "https://retailradar.farhankhan.site",
    image: "/images/retail-radar.png",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "Faucix",
    description: "Premium sanitaryware and bathware manufacturer website with product catalog.",
    url: "https://faucix.devian.in",
    image: "/images/faucix.png",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "AR Cloud Kitchen",
    description: "Restaurant website with online menu, ordering integration, and brand presence.",
    url: "https://arcloudkitchen.devian.in",
    image: "/images/ar-cloud-kitchen.png",
    techStack: ["Next.js", "Tailwind CSS"],
  },
];

export const projectsPage: Project[] = [
  {
    title: "Ghost",
    description: "AI source attribution and final PR diff enforcement for open source projects.",
    url: "https://ghost.farhankhan.site",
    image: "/images/ghost-site.png",
    techStack: ["Next.js", "C++", "Git"],
  },
  {
    title: "Retail Radar",
    description: "Retail inventory and operations management dashboard for modern retailers.",
    url: "https://retailradar.farhankhan.site",
    image: "/images/retail-radar.png",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "Faucix",
    description: "Premium sanitaryware and bathware manufacturer website with product catalog.",
    url: "https://faucix.devian.in",
    image: "/images/faucix.png",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "AR Cloud Kitchen",
    description: "Restaurant website with online menu, ordering integration, and brand presence.",
    url: "https://arcloudkitchen.devian.in",
    image: "/images/ar-cloud-kitchen.png",
    techStack: ["Next.js", "Tailwind CSS"],
  },
];

export const workExperience: WorkExperience[] = [
  {
    company: "Central Road Research Institute (CSIR-CRRI)",
    logo: "/images/crri_logo.png",
    jobTitle: "Software Engineer",
    employmentType: "Full-time",
    duration: "Aug 2026 - Present",
    location: "Delhi, India · On-site",
    description:
      "Building responsive web applications, Linux-based web servers, and internal software systems with a focus on software & web design.",
    url: "https://crridom.gov.in",
  },
  {
    company: "Hillview Global",
    logo: "/images/hillview_logo.png",
    jobTitle: "Technical Advisor",
    employmentType: "Part-time",
    duration: "Nov 2026 - Present",
    location: "Delhi, India · Remote",
    description:
      "Advising on system architecture, stack selection, software design, and scalable full-stack web engineering practices.",
    url: "#",
  },
  {
    company: "Edslash",
    logo: "/images/edslash_logo.png",
    jobTitle: "Full Stack Developer",
    duration: "Apr 2025 - Jun 2025",
    url: "https://edslash.com",
  },
  {
    company: "Vizack Enterprises",
    logo: "/images/vizack_logo.jpg",
    jobTitle: "Full Stack Developer",
    duration: "Jan 2024 - Mar 2024",
    url: "https://vizackenterprises.com",
  },
  {
    company: "Spark Club",
    logo: "/images/spark_club_logo.jpg",
    jobTitle: "Founder",
    duration: "Apr 2024 - Present",
    url: "https://chat.whatsapp.com/L1TnMG7ntdw87JRw6vpovO",
  },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/farhankhan197", iconName: "github" },
  { name: "Twitter", url: "https://twitter.com/Farhankhan_twt", iconName: "twitter" },
  { name: "LeetCode", url: "https://leetcode.com/farhankhan19", iconName: "leetcode" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/farhan-khan-71a857296/", iconName: "linkedin" },
  { name: "Instagram", url: "https://www.instagram.com/musunoa/", iconName: "instagram" },
  { name: "Resume", url: "/Farhan_Khan_Resume.pdf", iconName: "resume" },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    list: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Web Design"],
  },
  {
    category: "Backend & Servers",
    list: ["Node.js", "Express", "Web Servers", "Flask", "Django", "REST APIs"],
  },
  {
    category: "Databases",
    list: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
  },
  {
    category: "DevOps & Tools",
    list: ["Linux", "Docker", "Kubernetes", "Git", "CI/CD", "Vercel"],
  },
  {
    category: "Core & Languages",
    list: ["C++", "Python", "Software Design", "Data Structures", "OOPS", "DBMS", "Operating Systems"],
  },
  {
    category: "Machine Learning",
    list: ["Python", "SciKit Learn", "Pandas", "NumPy", "Matplotlib", "TensorFlow", "PyTorch", "OpenCV"],
  },
];
