"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { WorkExperience } from "@/lib/types";

interface ExperienceCardProps {
  experience: WorkExperience;
  index: number;
  isLast?: boolean;
}

export default function ExperienceCard({
  experience,
  index,
  isLast = false,
}: ExperienceCardProps) {
  // Mount the highlights on first use, then keep them for smooth reversals.
  const [details, setDetails] = useState<"initial" | "open" | "closed">("initial");
  const isExpanded = details === "open";
  const isPresent = experience.duration.toLowerCase().includes("present");
  const isFirst = index === 0;
  const hasExternalUrl = Boolean(experience.url && experience.url !== "#");
  const hasHighlights = Boolean(
    experience.highlights && experience.highlights.length > 0,
  );

  return (
    <article className="relative pl-7 pb-4 last:pb-0 group">
      {!isFirst && (
        <span
          aria-hidden="true"
          className="absolute left-[4.5px] top-0 h-6 w-px bg-foreground/25"
        />
      )}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[4.5px] top-[34px] bottom-0 w-px bg-foreground/25"
        />
      )}
      <span
        className={`absolute left-0 top-6 h-2.5 w-2.5 rounded-full ring-2 ring-background transition-colors duration-200 ${
          isPresent
            ? "bg-emerald-500"
            : "bg-muted-foreground/70 group-hover:bg-foreground"
        }`}
      />
      <div className="rounded-xl border border-border/80 bg-background/55 backdrop-blur-lg p-5 shadow-sm transition-colors duration-200 group-hover:border-foreground/50 group-hover:bg-background/75">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <Image
            src={experience.logo}
            alt={experience.company}
            width={48}
            height={48}
            className="rounded-full shrink-0 object-cover bg-white border border-border/50"
          />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {hasExternalUrl ? (
                <a
                  href={experience.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-base font-semibold text-foreground/90 transition-colors duration-200 group-hover:text-foreground hover:underline"
                >
                  <span>{experience.company}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-colors duration-200 group-hover:text-foreground" />
                </a>
              ) : (
                <h3 className="text-base font-semibold text-foreground/90 transition-colors duration-200 group-hover:text-foreground">
                  {experience.company}
                </h3>
              )}
              {isPresent && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Present
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-foreground/85 mt-0.5">
              {experience.jobTitle}
              {experience.employmentType ? (
                <span className="text-muted-foreground font-normal">
                  {" "}
                  · {experience.employmentType}
                </span>
              ) : null}
            </p>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              {experience.duration}
              {experience.location ? ` · ${experience.location}` : ""}
            </p>
            {experience.description && (
              <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">
                {experience.description}
              </p>
            )}

            {(experience.techStack?.length || hasHighlights) && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                {experience.techStack && experience.techStack.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {experience.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] bg-muted/80 text-muted-foreground border border-border/60 rounded-md px-2 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span />
                )}

                {hasHighlights && (
                  <button
                    type="button"
                    onClick={() => setDetails(isExpanded ? "closed" : "open")}
                    aria-expanded={isExpanded}
                    aria-controls={`work-details-${index}`}
                    aria-label={`${isExpanded ? "Hide details" : "Details"} for ${experience.company}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? "Hide details" : "Details"}</span>
                    <ChevronDown className="work-chevron h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            {hasHighlights && (
              <div id={`work-details-${index}`} className="work-details" inert={!isExpanded}>
                <div className="min-h-0 overflow-hidden">
                  {details !== "initial" && (
                    <ul className="relative mt-3 pt-3 space-y-1.5 list-disc pl-4 text-sm text-muted-foreground">
                      {experience.highlights?.map(item => (
                        <li key={item} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
