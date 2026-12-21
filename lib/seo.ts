import type { Metadata } from "next";

export const origin = "https://www.farhankhan.site";
export const siteName = "Farhan Khan";
export const pages = {
  "/": {
    title: "Farhan Khan | Software Engineer at CSIR-CRRI",
    description: "Farhan Khan is a software engineer at CSIR-CRRI and technical advisor at Hillview Global. Explore his full-stack web apps, Linux servers and AI tools.",
  },
  "/about": {
    title: "About Farhan Khan | Software Engineer & Technical Advisor",
    description: "Farhan Ahmad Khan’s journey from founding Spark Club to software engineering at CSIR-CRRI and advising Hillview Global on system architecture.",
  },
  "/projects": {
    title: "Farhan Khan’s Projects | Full-Stack Web Apps & AI Tools",
    description: "Explore Ghost for AI code attribution, Alexandria for RAG search across 19,000+ engineering questions, and Retail Radar for real-time inventory tracking.",
  },
  "/skills": {
    title: "Farhan Khan’s Skills | Next.js, Python, Linux & AI",
    description: "See how Farhan Khan uses React, Next.js, Node.js, Python, PostgreSQL and Linux across full-stack projects, AI tools and web server infrastructure.",
  },
  "/contact": {
    title: "Contact Farhan Khan | Software Engineering & Advisory",
    description: "Contact Farhan Khan for technical advisory, full-stack web development, Linux server infrastructure and AI project collaborations.",
  },
} as const;

export type PublicPath = keyof typeof pages;
export const personId = origin + "/#person";
export const websiteId = origin + "/#website";

export function pageMetadata(path: PublicPath): Metadata {
  const { title, description } = pages[path];
  const url = origin + path;
  const image = origin + "/images/og-image.png";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: path === "/about" ? "profile" : "website",
      siteName, title, description, url, locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: "Farhan Khan — Software Engineer & Full-Stack Developer" }],
    },
    twitter: {
      card: "summary_large_image", creator: "@cybermikoshi_", title, description, images: [image],
    },
  };
}
