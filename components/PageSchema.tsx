import { education, projects, skillCategories, workExperience } from "@/lib/data";
import { origin as siteUrl, pages, personId, websiteId, siteName, type PublicPath } from "@/lib/seo";

const identity = [
  {
    "@type": "Person",
    "@id": personId,
    name: siteName,
    alternateName: "Farhan Ahmad Khan",
    url: siteUrl + "/",
    image: `${siteUrl}/images/iyel4h.jpg`,
    jobTitle: "Software Engineer",
    description: pages["/"].description,
    email: "mailto:farhankhan.code@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    worksFor: workExperience
      .filter(job => job.duration.endsWith("Present"))
      .map(job => ({ "@type": "Organization", name: job.company, url: job.url })),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education[0].institution,
    },
    sameAs: [
      "https://github.com/farhankhan197",
      "https://www.linkedin.com/in/farhan-khan-71a857296/",
      "https://x.com/cybermikoshi_",
      "https://leetcode.com/farhankhan19",
      "https://www.instagram.com/musunoa/",
    ],
    knowsAbout: [
      "Software Design",
      "Web Design",
      "Linux",
      "Web Servers",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "PostgreSQL",
      "MongoDB",
      "Machine Learning",
      "Retrieval-Augmented Generation",
    ],
  },
  {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl + "/",
    name: siteName,
    alternateName: "Starfield",
    description: pages["/"].description,
    publisher: {
      "@id": personId,
    },
  },
];

const pageTypes = {
  "/": "WebPage",
  "/about": "ProfilePage",
  "/projects": "CollectionPage",
  "/skills": "WebPage",
  "/contact": "ContactPage",
};

function projectList() {
  return {
    "@type": "ItemList",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url: project.url,
        image: siteUrl + project.image,
        author: { "@id": personId },
        keywords: project.techStack,
        sameAs: project.githubUrl,
      },
    })),
  };
}

export default function PageSchema({ path }: { path: PublicPath }) {
  const url = siteUrl + path;
  const { title, description } = pages[path];
  const page = {
    "@type": pageTypes[path],
    "@id": url + "#page",
    url,
    name: title,
    description,
    isPartOf: { "@id": websiteId },
    author: { "@id": personId },
    mainEntity: path === "/projects" ? projectList() : { "@id": personId },
    keywords: path === "/skills"
      ? [...new Set(skillCategories.flatMap(category => category.list))]
      : undefined,
  };
  const graph = { "@context": "https://schema.org", "@graph": [...identity, page] };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
