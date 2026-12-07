"use client";
import { Skill } from "@/lib/types";
import { Code2, Database, FileText, Globe, Layers, Palette, Server, Terminal } from "lucide-react";
import { JSX } from "react";

const skillIcons: Record<string, JSX.Element> = {
  javascript: <Code2 className="h-4 w-4 text-yellow-500" />,
  typescript: <Code2 className="h-4 w-4 text-blue-500" />,
  python: <Terminal className="h-4 w-4 text-sky-400" />,
  react: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  ),
  nextjs: <Globe className="h-4 w-4" />,
  tailwind: <Layers className="h-4 w-4 text-teal-400" />,
  nodejs: <Server className="h-4 w-4 text-green-500" />,
  express: <Server className="h-4 w-4 text-muted-foreground" />,
  mongodb: <Database className="h-4 w-4 text-emerald-500" />,
  postgresql: <Database className="h-4 w-4 text-blue-400" />,
  linux: <Terminal className="h-4 w-4 text-amber-400" />,
  webdesign: <Palette className="h-4 w-4 text-pink-400" />,
};

interface SkillBadgeProps {
  skill: Skill;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
  const icon = skill.iconName ? (skillIcons[skill.iconName] ?? <FileText className="h-4 w-4" />) : <FileText className="h-4 w-4" />;

  return (
    <div className="flex items-center gap-2 bg-muted/80 border border-border/60 text-foreground/85 rounded-full px-4 py-2 transition-colors duration-200 hover:border-foreground/45 hover:text-foreground">
      {icon}
      <span className="text-sm font-medium">{skill.name}</span>
    </div>
  );
}
