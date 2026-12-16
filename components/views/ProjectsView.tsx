"use client";
import { JSX } from "react";
import NavBar from "@/components/Navbar";
import Planet from "@/components/Planet";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function ProjectsView(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">
      <NavBar />

      <main
        id="main-content"
        className="projects w-full max-w-[59rem] px-6 flex-1 mt-24"
      >
        <div className="text-center mb-10">
          <Planet moon="Ganymede" />
          <span className="world-name">Ganymede</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Projects
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2 max-w-xl mx-auto">
            Full-stack web applications, AI/RAG tools, and production client
            platforms.
          </p>
        </div>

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
