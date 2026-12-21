import ProjectsView from "@/components/views/ProjectsView";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/PageSchema";

export const metadata = pageMetadata("/projects");

export default function ProjectsPage() {
  return (
    <>
      <PageSchema path="/projects" />
      <ProjectsView />
    </>
  );
}
