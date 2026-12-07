"use client";
import { JSX } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResumeButton from "@/components/ResumeButton";
import { education, socialLinks } from "@/lib/data";

export default function AboutView(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">
      <NavBar />

      <main className="w-full max-w-[59rem] px-6 flex-1 mt-24 space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-8 shadow-sm"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            About Me
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-foreground/90">
            I am a Computer Science graduate (<strong>B.Tech, 2026</strong>),
            currently working as a{" "}
            <strong>Software Engineer at CSIR-CRRI</strong> and{" "}
            <strong>Technical Advisor at Hillview Global</strong>. I enjoy
            solving complex problems and building{" "}
            <strong>high-performance web applications</strong>, Linux-based web
            servers, and <strong>AI-driven solutions</strong>.
          </p>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            Whether it&apos;s designing clean web interfaces, configuring
            reliable backend and server infrastructure, or shipping RAG and ML
            workflows, I focus on maintainability, performance, and practical
            impact.
          </p>

          <div className="mt-6">
            <ResumeButton />
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-8 shadow-sm"
        >
          <h2 className="text-2xl font-bold tracking-tight mb-4">My Journey</h2>

          <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
            I started my tech journey in <strong>2022</strong> with web
            development. By <strong>2023</strong>, I had built my first{" "}
            <strong>full-stack application</strong>, and since then I&apos;ve
            worked across startups, client engagements, and research
            institutions.
          </p>

          <p className="text-base sm:text-lg leading-relaxed mt-4 text-muted-foreground">
            Previously, I worked as a Full Stack Developer at{" "}
            <strong>Vizack Enterprises</strong> and <strong>Edslash</strong>,
            and founded <strong>Spark Club</strong> to bring together student
            developers. Today, I build responsive web applications and
            Linux-based web servers at{" "}
            <strong>Central Road Research Institute (CSIR-CRRI)</strong> while
            advising on system architecture and scalable web engineering at{" "}
            <strong>Hillview Global</strong>.
          </p>
        </motion.section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-6 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-xl font-bold tracking-tight">Education</h2>
            </div>
            {education.map((edu) => (
              <div key={edu.institution}>
                <p className="font-semibold">{edu.institution}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {edu.degree}
                </p>
                <p className="font-mono text-xs text-muted-foreground mt-2">
                  {edu.score} &middot; {edu.duration} &middot; {edu.location}
                </p>
              </div>
            ))}
          </motion.section>

          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl border border-border/80 bg-background/55 backdrop-blur-lg p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold tracking-tight mb-4">
              What Excites Me
            </h2>
            <div className="grid grid-cols-2 gap-3 text-sm font-medium">
              <span className="bg-muted/80 text-foreground/90 p-2.5 rounded-lg text-center">
                Web Architecture
              </span>
              <span className="bg-muted/80 text-foreground/90 p-2.5 rounded-lg text-center">
                Linux &amp; Servers
              </span>
              <span className="bg-muted/80 text-foreground/90 p-2.5 rounded-lg text-center">
                Web Design
              </span>
              <span className="bg-muted/80 text-foreground/90 p-2.5 rounded-lg text-center">
                Applied AI / ML
              </span>
            </div>
          </motion.section>
        </div>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-center pt-2"
        >
          <h2 className="text-xl font-bold tracking-tight mb-4">
            Let&apos;s Connect
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border bg-background/60 hover:bg-accent px-5 py-2 text-sm font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
