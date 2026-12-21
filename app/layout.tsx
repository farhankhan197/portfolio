import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./observatory.css";
import "./details.css";
import "@/components/views/skills.css";
import { ThemeProvider } from "@/components/theme-provider";
import StarfieldBackground from "@/components/StarField";
import Navbar from "@/components/Navbar";
import { origin as siteUrl, pages } from "@/lib/seo";

// Latin and portfolio symbols from Geist Variable, retaining the full weight axis.
const GeistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const defaultDescription = pages["/"].description;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: pages["/"].title, template: "%s | Farhan Khan" },
  description: defaultDescription,
  authors: [{ name: "Farhan Ahmad Khan", url: siteUrl }],
  creator: "Farhan Ahmad Khan",
  publisher: "Farhan Ahmad Khan",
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
    icon: [
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
        >
          <StarfieldBackground />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
