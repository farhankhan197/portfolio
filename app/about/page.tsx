import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";

const title = "About";
const description =
  "Learn about Farhan Ahmad Khan — B.Tech CS graduate (R.G.P.V), Software Engineer at CSIR-CRRI, Technical Advisor at Hillview Global, and founder of Spark Club.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `${title} | Farhan Khan`,
    description,
    url: "https://farhankhan.site/about",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Farhan Khan`,
    description,
    images: ["/images/og-image.png"],
  },
};

export default function AboutPage() {
  return <AboutView />;
}
