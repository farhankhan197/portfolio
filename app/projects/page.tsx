import type { Metadata } from "next";
import ProjectsView from "@/components/views/ProjectsView";
import { projects } from "@/lib/data";

const title = "Projects";
const description =
  "Selected projects by Farhan Khan: Ghost (AI PR attribution), Alexandria (19,000+ question RAG bank), Retail Radar, Vizack Enterprises, Faucix, and AR Cloud Kitchen.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `${title} | Farhan Khan`,
    description,
    url: "https://farhankhan.site/projects",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Farhan Khan`,
    description,
    images: ["/images/og-image.png"],
  },
};

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Projects | Farhan Khan",
  description,
  url: "https://farhankhan.site/projects",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      description: project.description,
      url: project.url,
    })),
  },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProjectsView />
    </>
  );
}
