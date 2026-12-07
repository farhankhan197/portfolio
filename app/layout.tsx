import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Doto } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import StarfieldBackground from "@/components/StarField";

const doto = Doto({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-doto",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://farhankhan.site"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Farhan Khan | Software Engineer & Full-Stack Developer",
    template: "%s | Farhan Khan",
  },
  description: "Software Engineer at CSIR-CRRI, Technical Advisor at Hillview Global, Full-Stack Developer, and Machine Learning Engineer building high-performance web applications and AI-driven solutions.",
  keywords: ["Full-Stack Developer", "Machine Learning", "React", "Next.js", "Portfolio", "Web Development"],
  authors: [{ name: "Farhan Khan", url: "https://farhankhan.site" }],
  creator: "Farhan Khan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://farhankhan.site",
    title: "Farhan Khan | Software Engineer & Full-Stack Developer",
    description: "Software Engineer at CSIR-CRRI, Technical Advisor at Hillview Global, Full-Stack Developer, and Machine Learning Engineer building high-performance web applications and AI-driven solutions.",
    siteName: "Farhan Khan Portfolio",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Farhan Khan Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farhan Khan | Software Engineer & Full-Stack Developer",
    description: "Software Engineer at CSIR-CRRI, Technical Advisor at Hillview Global, Full-Stack Developer, and Machine Learning Engineer building high-performance web applications and AI-driven solutions.",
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


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${doto.variable}`} suppressHydrationWarning>
        <head />
        <body className="font-sans antialiased">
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
            
            <div id="main-content">
              {children}
            </div>
          </ThemeProvider>
        </body>
      </html>
    </>
  );
}
