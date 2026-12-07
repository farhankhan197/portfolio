"use client";
import Link from "next/link";
import { socialLinks, getSocialIcon } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="w-full py-8 mt-16 bg-background/80 backdrop-blur-md border-t border-foreground/20 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.35)]">
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-4">
          {socialLinks.map((link) => (
            <Link
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label={link.name}
            >
              {getSocialIcon(link.iconName)}
            </Link>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          Built with ❤️ by Farhan Khan
        </p>
      </div>
    </footer>
  );
}