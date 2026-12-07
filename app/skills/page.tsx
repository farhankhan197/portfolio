import type { Metadata } from "next";
import SkillsView from "@/components/views/SkillsView";

const title = "Skills";
const description =
  "Technical stack of Farhan Khan: Next.js, React, TypeScript, Node.js, Linux web servers, PostgreSQL, MongoDB, Python, Machine Learning, and Software Design.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: `${title} | Farhan Khan`,
    description,
    url: "https://farhankhan.site/skills",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Farhan Khan`,
    description,
    images: ["/images/og-image.png"],
  },
};

export default function SkillsPage() {
  return <SkillsView />;
}
