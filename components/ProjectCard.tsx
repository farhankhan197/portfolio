"use client";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import GithubIcon from "@/components/GithubIcon";
import { projectStudies } from "@/lib/projectStudies";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  priority?: boolean;
  heading?: "h2" | "h3";
}

export default function ProjectCard({ project, index, priority = false, heading: Heading = "h2" }: ProjectCardProps) {
  const study = projectStudies[project.title];
  const repoOnly = project.url.startsWith("https://github.com/");
  const repo = repoOnly ? project.url : project.githubUrl;
  const linkLabel = study?.demo ? "Live demo" : "Visit site";
  return (
    <article
      data-project={index}
      data-study={study ? "" : undefined}
      className="group flex flex-col md:flex-row overflow-hidden rounded-xl border border-border/80 bg-background/55 backdrop-blur-lg shadow-sm transition-colors duration-200 hover:border-foreground/50 hover:bg-background/75"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="preview"
        onPointerDown={event => {
          if (event.pointerType === "touch") event.currentTarget.setAttribute("data-pressed", "");
        }}
        onPointerUp={event => event.currentTarget.removeAttribute("data-pressed")}
        onPointerCancel={event => event.currentTarget.removeAttribute("data-pressed")}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          sizes="(max-width: 767px) 88vw, (max-width: 1318px) 39vw, 511px"
          className="object-cover"
        />
        <span className="preview-orbit" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </a>
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Heading className="flex">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-lg font-semibold text-foreground/90 transition-colors duration-200 group-hover:text-foreground hover:underline"
              >
                <span>{project.title}</span>
              </a>
            </Heading>

            <div className="project-links">
              {!repoOnly && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${linkLabel} — ${project.title}`}
                >
                  {linkLabel}
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
              {repo && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Repo — ${project.title} GitHub repository`}
                >
                  <GithubIcon size={14} className="h-3.5 w-3.5" />
                  <span>Repo</span>
                </a>
              )}
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            {project.description}
          </p>

          {!study && project.highlights && project.highlights.length > 0 && (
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
        {study && (
          <details className="case-study">
            <summary>
              Case study<span className="sr-only"> for {project.title}</span>
              <ChevronDown size={15} aria-hidden />
            </summary>
            <dl>
              <dt>Problem</dt>
              <dd>{study.problem}</dd>
              <dt>My role</dt>
              <dd>{study.role}</dd>
              <dt>Technical decisions</dt>
              <dd>{study.decisions}</dd>
              <dt>Outcome</dt>
              <dd>{study.outcome}</dd>
            </dl>
          </details>
        )}
      </div>
    </article>
  );
}
