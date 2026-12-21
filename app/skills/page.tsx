import "@/components/views/skills.css";
import SkillsView from "@/components/views/SkillsView";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/PageSchema";

export const metadata = pageMetadata("/skills");

export default function SkillsPage() {
  return (
    <>
      <PageSchema path="/skills" />
      <SkillsView />
    </>
  );
}
