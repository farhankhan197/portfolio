import type { MetadataRoute } from "next";
import { origin, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Deploy time does not indicate when a page's content last changed.
  return Object.keys(pages).map(path => ({ url: origin + path }));
}
