"use client";
import Link from "next/link";
import { navItems, socialLinks, getSocialIcon } from "@/lib/data";

const footerLinks = [{ name: "Home", path: "/" }, ...navItems];

export default function Footer() {
  return (
    <footer className="w-full py-8 px-6 mt-16 bg-background/80 backdrop-blur-md border-t border-foreground/20 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.35)]">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-5">
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
          {footerLinks.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className="hover:text-foreground transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <Link
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label={link.name}
              title={link.name}
            >
              {getSocialIcon(link.iconName)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-xs text-muted-foreground text-center">
          <span>&copy; 2026 Farhan Khan</span>
          <span className="hidden sm:inline">&middot;</span>
          <span>Built with ❤️ by Farhan Khan</span>
        </div>

        <p className="md:hidden font-mono text-[11px] text-muted-foreground/75">
          Hold anywhere to warp
        </p>
      </div>
    </footer>
  );
}
