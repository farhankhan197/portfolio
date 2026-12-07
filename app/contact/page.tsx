import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

const title = "Contact";
const description =
  "Get in touch with Farhan Khan for technical advisory, full-stack engineering, Linux web infrastructure, or software collaborations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${title} | Farhan Khan`,
    description,
    url: "https://farhankhan.site/contact",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Farhan Khan`,
    description,
    images: ["/images/og-image.png"],
  },
};

export default function ContactPage() {
  return <ContactView />;
}
