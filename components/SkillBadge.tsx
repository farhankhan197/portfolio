"use client";
import { JSX } from "react";
import { Skill } from "@/lib/types";

const skillIcons: Record<string, JSX.Element> = {
  javascript: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M13.6 18.2c.4.7.9 1.2 1.9 1.2.8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.4-1.4-2.4-3.1 0-1.5 1.2-2.7 3-2.7 1.3 0 2.3.5 2.9 1.7l-1.6 1c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.5.2c1.7.7 2.7 1.5 2.7 3.2 0 1.8-1.4 2.9-3.4 2.9-1.9 0-3.1-.9-3.7-2.1l1.8-1.1zm-6.9.2c.3.5.6.9 1.3.9.6 0 1-.3 1-1.3v-6.8h2v6.9c0 2.1-1.2 3.1-3 3.1-1.6 0-2.5-.8-3-1.8l1.7-1z"
        fill="#000000"
      />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M10.7 12.9H8v8.2H6v-8.2H3.3v-1.7h7.4v1.7zm3.1 6.3c.5.4 1.2.7 2 .7 1.1 0 1.7-.5 1.7-1.2 0-.6-.4-1-1.5-1.4l-.7-.3c-1.6-.6-2.4-1.4-2.4-2.8 0-1.6 1.3-2.8 3.2-2.8 1.2 0 2.1.3 2.8.9l-.9 1.5c-.5-.4-1.2-.6-1.9-.6-.9 0-1.4.4-1.4 1 0 .6.4.9 1.5 1.3l.7.3c1.6.6 2.5 1.4 2.5 2.9 0 1.8-1.4 3-3.5 3-1.4 0-2.6-.4-3.3-1.1l1.2-1.4z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.8s2.2 3.7 2.2 3.7h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S15.9 2 11.9 2zm-2 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
        fill="#3776AB"
      />
      <path
        d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14.2s-2.2-3.7-2.2-3.7h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.4S8.1 22 12.1 22zm2-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
        fill="#FFD43B"
      />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M9 16.2V8.2l7.6 9.8" stroke="var(--background)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="15.2" y1="8.2" x2="15.2" y2="13.2" stroke="var(--background)" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-sky-400" fill="currentColor" aria-hidden="true">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-green-500" fill="currentColor" aria-hidden="true">
      <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm3.7 13.3c0 1.4-1 2.2-2.7 2.2-1.1 0-2-.4-2.5-1.1l1-.7c.3.4.8.7 1.4.7.8 0 1.2-.4 1.2-1.1V9.5h1.6v5.8z" />
    </svg>
  ),
  express: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M3 12h8M3 8h7M3 16h7" />
      <path d="M14 8l6 8M20 8l-6 8" />
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-emerald-500" fill="currentColor" aria-hidden="true">
      <path d="M12 2C9.5 6.2 7 9.4 7 13.4c0 3.2 2 5.9 4.5 6.8V22h1v-1.8c2.5-.9 4.5-3.6 4.5-6.8C17 9.4 14.5 6.2 12 2z" />
    </svg>
  ),
  postgresql: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-sky-400" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7" ry="3" />
      <path d="M5 6.5v5c0 1.66 3.13 3 7 3s7-1.34 7-3v-5" />
      <path d="M5 11.5v5c0 1.66 3.13 3 7 3 1.4 0 2.7-.18 3.8-.5" />
      <path d="M16 14v4.5c0 1.2.8 2 1.8 2s1.7-.7 1.7-1.7" />
    </svg>
  ),
  linux: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c-2.5 0-4 2-4 4.5 0 1.4.4 2.4-.5 3.6C6.4 12.6 5.5 14.2 5.5 16c0 2.8 2.7 4.5 6.5 4.5s6.5-1.7 6.5-4.5c0-1.8-.9-3.4-2-4.9-.9-1.2-.5-2.2-.5-3.6C16 5 14.5 3 12 3z" />
      <circle cx="10.3" cy="7.5" r="0.6" fill="currentColor" />
      <circle cx="13.7" cy="7.5" r="0.6" fill="currentColor" />
      <path d="M10.5 9.8l1.5 1 1.5-1" />
    </svg>
  ),
  webdesign: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-pink-400" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18" />
      <path d="M9 9v11" />
      <circle cx="6" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
};

interface SkillBadgeProps {
  skill: Skill;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
  const icon = skill.iconName ? skillIcons[skill.iconName] : null;

  return (
    <div className="flex items-center gap-2 bg-muted/80 border border-border/60 text-foreground/85 rounded-full px-4 py-2 transition-colors duration-200 hover:border-foreground/45 hover:text-foreground">
      {icon}
      <span className="text-sm font-medium">{skill.name}</span>
    </div>
  );
}
