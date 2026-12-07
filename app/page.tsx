import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "https://farhankhan.site",
  },
};

export default function HomePage() {
  return <HomeView />;
}
