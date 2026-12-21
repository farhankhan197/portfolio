import HomeView from "@/components/views/HomeView";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/PageSchema";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <PageSchema path="/" />
      <HomeView />
    </>
  );
}
