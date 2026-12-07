import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    host: "https://farhankhan.site",
    sitemap: "https://farhankhan.site/sitemap.xml",
  };
}
