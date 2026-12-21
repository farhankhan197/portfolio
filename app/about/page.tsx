import AboutView from "@/components/views/AboutView";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/PageSchema";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return (
    <>
      <PageSchema path="/about" />
      <AboutView />
    </>
  );
}
