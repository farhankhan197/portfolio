import ContactView from "@/components/views/ContactView";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/PageSchema";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <PageSchema path="/contact" />
      <ContactView />
    </>
  );
}
