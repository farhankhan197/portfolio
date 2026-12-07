"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WorkExperience } from "@/lib/types";

interface ExperienceCardProps {
  experience: WorkExperience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const isPresent = experience.duration.toLowerCase().includes("present");
  const hasExternalUrl = Boolean(experience.url && experience.url !== "#");

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-6 border-l border-border/80 group"
    >
      <span
        className={`absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full border-2 border-background transition-colors duration-200 ${
          isPresent
            ? "bg-emerald-500"
            : "bg-muted-foreground/60 group-hover:bg-foreground"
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
                <Link
                  href={experience.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-base font-semibold text-foreground/90 transition-colors duration-200 group-hover:text-foreground hover:underline"
                >
                  <span>{experience.company}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-colors duration-200 group-hover:text-foreground" />
                </Link>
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
                <span className="text-muted-foreground font-normal"> · {experience.employmentType}</span>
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
          </div>
        </div>
      </div>
    </motion.article>
  );
}
