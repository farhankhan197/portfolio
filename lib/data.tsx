import { Skill, SocialLink, WorkExperience, Project, NavItem, SkillCategory, EducationItem } from "./types";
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

export const featuredProjects: Project[] = [
  {
    title: "Ghost",
    description: "AI source attribution and final PR diff enforcement for open source projects.",
    url: "https://ghost.farhankhan.site",
    githubUrl: "https://github.com/farhankhan197/ghost",
    image: "/images/ghost-site.png",
    techStack: ["Next.js", "C++", "Git"],
    highlights: [
      "Tracks AI-assisted vs. human-authored code attribution across repository history",
      "Enforces final PR diff attribution checks for open-source maintainers",
    ],
  },
  {
    title: "Alexandria",
    description: "RAG-based question bank for engineering papers indexing over 19,000 questions.",
    url: "https://alexandria-vert.vercel.app",
    image: "/images/alexandria.png",
    techStack: ["Next.js", "Python", "Postgres", "LlamaIndex"],
    highlights: [
      "Indexes 19,000+ engineering questions and 150+ exam papers with semantic RAG search",
      "Provides topic-level exploration and AI-powered mock paper generation",
    ],
  },
  {
    title: "Retail Radar",
    description: "Scalable retail inventory and operations management dashboard with real-time tracking.",
    url: "https://retailradar.farhankhan.site",
    image: "/images/retail-radar.png",
    techStack: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    highlights: [
      "Real-time inventory tracking with JWT-authenticated operations dashboard",
      "Full-stack REST API backend backed by Node.js, Express, and MongoDB",
    ],
  },
  {
    title: "Vizack Enterprises",
    description: "Production business website featuring a custom CMS and technical SEO optimization.",
    url: "https://vizackenterprises.com",
    githubUrl: "https://github.com/farhankhan197/vizack.com-farhan",
    image: "/images/vizack.png",
    techStack: ["Next.js", "React", "CMS", "SEO"],
    highlights: [
      "Custom CMS workflow and responsive Next.js architecture for easy content updates",
      "Technical SEO optimization improving search indexing and client visibility",
    ],
  },
  {
    title: "ScamShield",
    description: "Practice spotting scams in simulated calls and chats, from suspicious courier links to requests for payment.",
    url: "https://scamshield.farhankhan.site",
    githubUrl: "https://github.com/farhankhan197/scamshield",
    image: "/images/scamshield.webp",
    techStack: ["React Native", "Expo", "TypeScript"],
    highlights: [
      "Play through scenarios in English, Hindi or Tamil",
      "Masks sensitive input and includes validation tests for 42 scenarios",
    ],
  },
  {
    title: "Ergosphere",
    description: "An interactive black hole that turns movement into sound. Drag across the particle field or tilt your phone to reshape the audio.",
    url: "https://ergosphere.vercel.app",
    githubUrl: "https://github.com/farhankhan197/ergosphere",
    image: "/images/ergosphere.webp",
    techStack: ["Next.js", "TypeScript", "Web Audio API"],
    highlights: [
      "Maps distance from the center to audio distortion in real time",
      "Load your own audio file to hear how the same movements affect different tracks",
    ],
  },
];

export const projects: Project[] = [
  ...featuredProjects,
  {
    title: "Mausam",
    description: "Compare forecasts across cities and check the weather for upcoming Google Calendar events.",
    url: "https://mausam.farhankhan.site",
    githubUrl: "https://github.com/farhankhan197/trao-assignment-weather-app",
    image: "/images/mausam.webp",
    techStack: ["TypeScript", "Google Calendar API", "OpenWeatherMap"],
    highlights: [
      "Resolves event locations to coordinates for local forecasts",
      "Includes an AI assistant for weather questions",
    ],
  },
  {
    title: "Arrival",
    description: "A single schedule for competitive programming contests on LeetCode, AtCoder and Codeforces.",
    url: "https://arrival.farhankhan.site",
    githubUrl: "https://github.com/farhankhan197/arrival",
    image: "/images/arrival.webp",
    techStack: ["Next.js", "TypeScript", "Postgres", "Drizzle ORM"],
    highlights: [
      "Fetches all three schedules in parallel and normalizes contest times before storing them",
      "Search by contest name or filter by platform",
    ],
  },
  {
    title: "Fading Thoughts",
    description: "A writing space where words dissolve into embers after 15 seconds. Rescue thoughts you want to revisit or let them fade.",
    url: "https://github.com/farhankhan197/fadingthoughts",
    image: "/images/fading-thoughts.webp",
    techStack: ["React", "Framer Motion", "IndexedDB"],
    highlights: [
      "Writing prompts help you start a new entry",
      "Rescued thoughts stay in the browser’s local database",
    ],
  },
  {
    title: "Faucix",
    description: "Premium sanitaryware and bathware manufacturer website with product catalog.",
    url: "https://faucix.devian.in",
    githubUrl: "https://github.com/farhankhan197/faucix",
    image: "/images/faucix.png",
    techStack: ["Next.js", "Tailwind CSS"],
    highlights: [
      "Structured product catalog showcase for sanitaryware and bathware collections",
      "Responsive Tailwind CSS UI built for fast browsing across desktop and mobile",
    ],
  },
  {
    title: "AR Cloud Kitchen",
    description: "Restaurant website with online menu, ordering integration, and brand presence.",
    url: "https://arcloudkitchen.devian.in",
    image: "/images/ar-cloud-kitchen.png",
    techStack: ["Next.js", "Tailwind CSS"],
    highlights: [
      "Interactive digital menu and streamlined online ordering integration",
      "Brand-focused storefront engineered with Next.js and Tailwind CSS",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (R.G.P.V)",
    degree: "B.Tech in Computer Science",
    score: "GPA: 8.35",
    duration: "2022 - 2026",
    location: "Madhya Pradesh, India",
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
    techStack: ["Linux", "Web Servers", "Web Design", "Software Design", "Next.js"],
    highlights: [
      "Designing and developing responsive web applications and internal software systems with a focus on clean software architecture and web design",
      "Configuring, deploying, and maintaining Linux-based web servers and full-stack modules to support research workflows and institutional tooling",
      "Collaborating across web design, implementation, code reviews, and iterative deployment to ensure system reliability",
    ],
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
    techStack: ["System Architecture", "Software Design", "Full-Stack Web", "API Workflows"],
    highlights: [
      "Advising on system architecture, technology stack selection, and scalable full-stack web engineering practices",
      "Reviewing software design, API workflows, and deployment strategies to improve maintainability and delivery speed",
    ],
    url: "http://www.hillviewglobalfin.com",
  },
  {
    company: "Edslash",
    logo: "/images/edslash_logo.png",
    jobTitle: "Full Stack Developer",
    duration: "Apr 2025 - Jun 2025",
    techStack: ["Node.js", "Express", "REST APIs", "SDLC"],
    highlights: [
      "Designed and developed RESTful APIs using Node.js and Express to handle structured data workflows",
      "Optimized request handling and routing logic, improving backend response efficiency and reducing latency",
      "Implemented structured error handling and logging across the full SDLC, including testing and deployment",
    ],
    url: "https://edslash.com",
  },
  {
    company: "Vizack Enterprises",
    logo: "/images/vizack_logo.jpg",
    jobTitle: "Full Stack Developer",
    duration: "Jan 2024 - Mar 2024",
    techStack: ["Next.js", "React", "SEO", "Frontend"],
    highlights: [
      "Built a responsive and scalable web application using Next.js and modern frontend practices",
      "Implemented SEO optimization and maintainable architecture, improving website visibility and search indexing",
      "Collaborated with stakeholders through iterative feedback cycles to deliver a polished production product",
    ],
    url: "https://vizackenterprises.com",
  },
  {
    company: "Spark Club",
    logo: "/images/spark_club_logo.jpg",
    jobTitle: "Founder",
    duration: "Apr 2024 - Apr 2026",
    techStack: ["Community", "Workshops", "Mentorship"],
    highlights: [
      "Established and grew a community of 30+ student developers, organizing coding sessions, technical discussions, and peer learning",
      "Coordinated collaborative technical projects and hands-on workshops to build practical engineering skills",
    ],
    url: "https://chat.whatsapp.com/L1TnMG7ntdw87JRw6vpovO",
  },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/farhankhan197", iconName: "github" },
  { name: "Twitter", url: "https://x.com/cybermikoshi_", iconName: "twitter" },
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
