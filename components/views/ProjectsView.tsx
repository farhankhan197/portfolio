"use client";
import { JSX } from "react";
import { motion } from "framer-motion";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function ProjectsView(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">
      <NavBar />

      <main className="w-full max-w-[59rem] px-6 flex-1 mt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Projects
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2 max-w-xl mx-auto">
            Full-stack web applications, AI/RAG tools, and production client platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
