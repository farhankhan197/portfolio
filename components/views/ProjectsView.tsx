"use client";
import { JSX, Suspense, useLayoutEffect, useRef } from "react";
import Planet from "@/components/Planet";
import AfterWarp from "@/components/AfterWarp";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function ProjectsView(): JSX.Element {
  const page = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const main = page.current;
    if (!main || !document.documentElement.hasAttribute("data-travel")) return;
    // A card can mount directly under the link that started the warp.
    // Only run its hover animation when the visitor interacts with this page.
    main.setAttribute("data-await-pointer", "");
    const events = new AbortController();
    function enableHover() {
      main?.removeAttribute("data-await-pointer");
      events.abort();
    }
    for (const type of ["pointermove", "pointerdown", "wheel"]) {
      window.addEventListener(type, enableHover, { passive: true, signal: events.signal });
    }
    return enableHover;
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">

      <main
        ref={page}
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
          {/* Hydrate each server-rendered card independently of the page controls. */}
          {projects.slice(0, 3).map((project, index) => (
            <Suspense key={project.title} fallback={null}>
              <ProjectCard project={project} index={index} priority={index === 0} />
            </Suspense>
          ))}
          <AfterWarp>
            {projects.slice(3).map((project, index) => (
              <Suspense key={project.title} fallback={null}>
                <ProjectCard project={project} index={index + 3} />
              </Suspense>
            ))}
          </AfterWarp>
        </div>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
