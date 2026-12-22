"use client";
import { openMap, worlds } from "@/lib/orbits";
import Image from "next/image";
import { Doto } from "next/font/google";
import Link from "next/link";
import { JSX, Suspense } from "react";
import { preload } from "react-dom";
import orbit from "@/app/orbit.webp";
import { ArrowRight, GraduationCap, Mail } from "lucide-react";
import Planet from "@/components/Planet";
import AfterWarp from "@/components/AfterWarp";
import Footer from "@/components/Footer";
import SkillBadge from "@/components/SkillBadge";
import ResumeButton from "@/components/ResumeButton";
import ExperienceCard from "@/components/ExperienceCard";
import ProjectCard from "@/components/ProjectCard";
import {
  skills,
  featuredProjects,
  projects,
  workExperience,
  education,
  socialLinks,
  getSocialIcon,
} from "@/lib/data";

const doto = Doto({ subsets: ["latin"], weight: "900", display: "swap" });

export default function HomeView(): JSX.Element {
  preload(orbit.src, { as: "image", fetchPriority: "high" });
  return (
    <div className="min-h-screen flex flex-col items-center bg-transparent text-foreground">

      <main
        id="main-content"
        className="home w-full max-w-[59rem] px-6 flex-1 flex flex-col gap-16 mt-24"
      >
        {/* Hero Section */}
        <section className="hero">
          <div className="sky">
            <div className="planet-light">
              <Planet />
            </div>
            <span className="world-name">Callisto</span>
            <button className="chart-callisto" aria-label="Callisto — open orbital map"
              title="Open orbital map" aria-haspopup="dialog" onClick={openMap} />
            {worlds.slice(1).map(({ moon, page, href }) => (
              <Link prefetch={false} key={moon} className="moon" href={href} aria-label={`${moon} — ${page}`}>
                <span className="satellite" data-world={moon}>
                  <span className="moon-texture" data-world={moon} aria-hidden="true" />
                </span>
                <span className="world-name">
                  <span>{moon}</span>
                  <span>{page} ↗</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="intro">
            <div className="identity">
              <Image
                src="/images/iyel4h.jpg"
                alt="Farhan Khan"
                width={54}
                height={54}
                priority
                className="rounded-full"
              />
              <span className="font-mono text-xs text-muted-foreground">
                Delhi, India
              </span>
              <Link prefetch={false} href="/contact" className="availability">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Open to Advisory &amp; Collaborations
              </Link>
            </div>

            <h1 className={doto.className}>Farhan Khan</h1>
            <p className="font-mono text-sm text-muted-foreground mt-1.5">
              Software Engineer @ <strong>CSIR-CRRI</strong> &middot; Technical
              Advisor @ <strong>Hillview Global</strong>
            </p>

            <p className="mt-4 text-base text-foreground/85 leading-relaxed">
              Computer Science graduate building high-performance web
              applications, Linux-based web servers, and AI-driven tools with a
              focus on clean software architecture and web design.
            </p>

            <div className="actions">
              <ResumeButton />
              <Link
                prefetch={false}
                href="/projects"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background/60 hover:bg-accent text-sm font-medium transition-colors"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                prefetch={false}
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background/60 hover:bg-accent text-sm font-medium transition-colors"
              >
                <Mail className="h-4 w-4" />
                Contact
              </Link>
            </div>

            <div className="socials">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target={
                    link.url.startsWith("http") || link.url.endsWith(".pdf")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    link.url.startsWith("http") || link.url.endsWith(".pdf")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={link.name}
                  title={link.name}
                  className="p-2 rounded-full border border-transparent hover:border-border hover:bg-muted/70 text-muted-foreground hover:text-foreground transition-all"
                >
                  {getSocialIcon(link.iconName)}
                </a>
              ))}
            </div>
          </div>
        </section>

        <AfterWarp>
          <HomeSections />
        </AfterWarp>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

function HomeSections() {
  return (
    <>
        <Suspense fallback={null}>
          {/* Work Experience */}
          <section>
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-2xl font-bold tracking-tight">
                Work Experience
              </h2>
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

        </Suspense>
        <Suspense fallback={null}>
          {/* Featured Projects */}
          <section>
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-2xl font-bold tracking-tight">
                Featured Projects
              </h2>
              <Link
                prefetch={false}
                href="/projects"
                className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                All projects ({projects.length})
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  heading="h3"
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </section>

        </Suspense>
        <Suspense fallback={null}>
          {/* Skills & Education */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-6 shadow-sm">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="text-xl font-bold tracking-tight">Core Stack</h2>
                <Link
                  prefetch={false}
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
        </Suspense>
    </>
  );
}
