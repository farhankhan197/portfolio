"use client";
import Image from "next/image";
import Link from "next/link";
import { JSX } from "react";
import { ArrowRight, GraduationCap, Mail } from "lucide-react";
import { motion } from "framer-motion";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillBadge from "@/components/SkillBadge";
import ResumeButton from "@/components/ResumeButton";
import ExperienceCard from "@/components/ExperienceCard";
import ProjectCard from "@/components/ProjectCard";
import {
  skills,
  projects,
  workExperience,
  education,
  socialLinks,
  getSocialIcon,
} from "@/lib/data";

export default function HomeView(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">
      <NavBar />

      <main className="w-full max-w-[59rem] px-6 flex-1 flex flex-col gap-16 mt-24">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col md:flex-row items-center gap-8 rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-8 shadow-sm"
        >
          <div className="shrink-0">
            <Image
              src="/images/iyel4h.jpg"
              alt="Farhan Khan"
              width={168}
              height={168}
              priority
              className="rounded-full ring-2 ring-border shadow-md object-cover"
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-3">
              <span className="font-mono text-xs text-muted-foreground">
                Delhi, India
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 px-3 py-0.5 rounded-full text-xs font-medium hover:bg-emerald-500/20 transition-colors"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Open to Advisory &amp; Collaborations
              </Link>
            </div>

            <h1 className="font-doto text-4xl sm:text-5xl font-extrabold tracking-wide">
              Farhan Khan
            </h1>
            <p className="font-mono text-sm text-muted-foreground mt-1.5">
              Software Engineer @ CSIR-CRRI &middot; Technical Advisor @ Hillview Global
            </p>

            <p className="mt-4 text-base text-foreground/85 leading-relaxed">
              Computer Science graduate building high-performance web
              applications, Linux-based web servers, and AI-driven tools with a
              focus on clean software architecture and web design.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <ResumeButton />
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background/60 hover:bg-accent text-sm font-medium transition-colors"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background/60 hover:bg-accent text-sm font-medium transition-colors"
              >
                <Mail className="h-4 w-4" />
                Contact
              </Link>
            </div>

            <div className="mt-6 flex items-center justify-center md:justify-start gap-3">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.url}
                  target={link.url.startsWith("http") || link.url.endsWith(".pdf") ? "_blank" : undefined}
                  rel={link.url.startsWith("http") || link.url.endsWith(".pdf") ? "noopener noreferrer" : undefined}
                  aria-label={link.name}
                  title={link.name}
                  className="p-2 rounded-full border border-transparent hover:border-border hover:bg-muted/70 text-muted-foreground hover:text-foreground transition-all"
                >
                  {getSocialIcon(link.iconName)}
                </Link>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Work Experience */}
        <section>
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Work Experience</h2>
            <span className="font-mono text-xs text-muted-foreground">
              {workExperience.length} roles
            </span>
          </div>
          <div>
            {workExperience.map((experience, index) => (
              <ExperienceCard
                key={experience.company}
                experience={experience}
                index={index}
                isLast={index === workExperience.length - 1}
              />
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section>
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Featured Projects</h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              All projects ({projects.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {projects.slice(0, 4).map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>

        {/* Skills & Education */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-6 shadow-sm">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="text-xl font-bold tracking-tight">Core Stack</h2>
              <Link
                href="/skills"
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Full breakdown
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-xl font-bold tracking-tight">Education</h2>
            </div>
            {education.map((edu) => (
              <div key={edu.institution}>
                <p className="font-semibold text-sm leading-snug">
                  {edu.institution}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {edu.degree}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span className="rounded bg-muted px-2 py-0.5 text-foreground/85">
                    {edu.score}
                  </span>
                  <span>{edu.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
