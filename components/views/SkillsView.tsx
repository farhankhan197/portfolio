"use client";
import { JSX } from "react";
import NavBar from "@/components/Navbar";
import Planet from "@/components/Planet";
import Footer from "@/components/Footer";
import { skillCategories } from "@/lib/data";

export default function SkillsView(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">
      <NavBar />

      <main
        id="main-content"
        className="skills w-full max-w-[59rem] px-6 flex-1 mt-24"
      >
        <div className="text-center mb-10">
          <Planet moon="Io" />
          <span className="world-name">Io</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Skills
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2">
            Technologies, infrastructure, and core CS fundamentals I work with
            regularly.
          </p>
        </div>

        <div className="inventory">
          {skillCategories.map((skill) => (
            <section
              key={skill.category}
              className="p-6 border border-border/80 rounded-2xl bg-background/55 backdrop-blur-lg shadow-sm"
            >
              <h2 className="text-lg font-bold tracking-tight mb-4">
                {skill.category}
              </h2>
              <div className="flex flex-wrap gap-2">
                {skill.list.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs bg-muted/80 text-foreground/90 border border-border/60 rounded-md px-2.5 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
