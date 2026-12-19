import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import "./observatory.css";
import "./details.css";
import "@/components/views/skills.css";
import { ThemeProvider } from "@/components/theme-provider";
import StarfieldBackground from "@/components/StarField";
import Navbar from "@/components/Navbar";



const siteUrl = "https://farhankhan.site";
const defaultTitle = "Farhan Khan | Software Engineer & Full-Stack Developer";
const defaultDescription =
  "Farhan Ahmad Khan — Software Engineer at CSIR-CRRI, Technical Advisor at Hillview Global, Full-Stack Developer, and Machine Learning Engineer building scalable web applications, Linux web servers, and AI solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: defaultTitle,
    template: "%s | Farhan Khan",
  },
  description: defaultDescription,
  keywords: [
    "Farhan Khan",
    "Farhan Ahmad Khan",
    "Software Engineer",
    "CSIR-CRRI",
    "Central Road Research Institute",
    "Hillview Global",
    "Technical Advisor",
    "Full-Stack Developer",
    "Machine Learning Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Linux",
    "Web Servers",
    "Web Design",
    "New Delhi",
    "farhankhan.site",
  ],
  authors: [{ name: "Farhan Ahmad Khan", url: siteUrl }],
  creator: "Farhan Ahmad Khan",
  publisher: "Farhan Ahmad Khan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: defaultTitle,
    description: defaultDescription,
    siteName: "Starfield — Farhan Khan Portfolio",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Farhan Khan — Software Engineer & Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    creator: "@cybermikoshi_",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", type: "image/png", sizes: "16x16", url: "/favicon-16x16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", url: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", url: "/android-chrome-192x192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", url: "/android-chrome-512x512.png" },
    ],
  },
  manifest: "/site.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Farhan Ahmad Khan",
      alternateName: "Farhan Khan",
      url: siteUrl,
      image: `${siteUrl}/images/iyel4h.jpg`,
      jobTitle: "Software Engineer",
      description: defaultDescription,
      email: "mailto:farhankhan.code@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN",
      },
      worksFor: [
        {
          "@type": "Organization",
          name: "Central Road Research Institute (CSIR-CRRI)",
          url: "https://crridom.gov.in",
        },
        {
          "@type": "Organization",
          name: "Hillview Global",
          url: "http://www.hillviewglobalfin.com",
        },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (R.G.P.V)",
      },
      sameAs: [
        "https://github.com/farhankhan197",
        "https://www.linkedin.com/in/farhan-khan-71a857296/",
        "https://x.com/cybermikoshi_",
        "https://leetcode.com/farhankhan19",
        "https://www.instagram.com/musunoa/",
      ],
      knowsAbout: [
        "Software Design",
        "Web Design",
        "Linux",
        "Web Servers",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "PostgreSQL",
        "MongoDB",
        "Machine Learning",
        "Retrieval-Augmented Generation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Starfield — Farhan Khan",
      description: defaultDescription,
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable}`}
      suppressHydrationWarning
    >
      <head />
      <body className="font-sans antialiased">
        {/* Prepare the in-frame and edge-clipped poses before starting the
            entrance clock. Only the first visit needs this cold paint. */}
        <script
          dangerouslySetInnerHTML={{ __html: `
            if (location.pathname === "/" && matchMedia("(prefers-reduced-motion: no-preference)").matches &&
                window.PerformanceObserver?.supportedEntryTypes?.includes("paint")) {
              const root = document.documentElement;
              const start = () => root.removeAttribute("data-sky-loading");
              const observer = new PerformanceObserver(list => {
                if (!list.getEntriesByName("first-contentful-paint").length) return;
                observer.disconnect();
                root.setAttribute("data-sky-loading", "edge");
                requestAnimationFrame(() => requestAnimationFrame(start));
              });
              observer.observe({type:"paint", buffered:true});
              root.setAttribute("data-sky-loading", "inside");
            }
          ` }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <StarfieldBackground />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
