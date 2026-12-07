"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import GithubIcon from "@/components/GithubIcon";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col md:flex-row overflow-hidden rounded-xl border border-border/80 bg-background/55 backdrop-blur-lg shadow-sm transition-colors duration-200 hover:border-foreground/50 hover:bg-background/75"
    >
      <Link
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-video w-full md:w-72 shrink-0 overflow-hidden bg-muted"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 288px"
          className="object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-lg font-semibold text-foreground/90 transition-colors duration-200 group-hover:text-foreground hover:underline"
            >
              <span>{project.title}</span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors duration-200 group-hover:text-foreground" />
            </Link>

            {project.githubUrl && (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/60 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/45 hover:text-foreground"
              >
                <GithubIcon size={14} className="h-3.5 w-3.5" />
                <span>Repo</span>
              </Link>
            )}
          </div>

          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-2.5 space-y-1 list-disc pl-4 text-xs text-muted-foreground/90">
              {project.highlights.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] bg-muted/80 text-muted-foreground border border-border/60 rounded-md px-2 py-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
