"use client";
import { JSX, useState } from "react";
import Planet from "@/components/Planet";
import Footer from "@/components/Footer";
import "./skills.css";
import { skillCategories, workExperience, projects } from "@/lib/data";

const evidence = [
  ...workExperience.map(job => ({title: job.company, detail: job.jobTitle, ...job})),
  ...projects.map(project => ({detail: "Project", ...project})),
];
function related(skill: string) {
  const tag = skill === "PostgreSQL" ? "Postgres" : skill;
  return evidence.filter(item => item.techStack?.includes(tag));
}

export default function SkillsView(): JSX.Element {
  const [selected, setSelected] = useState<{category:string; name:string}>();

  return (
    <div className="min-h-screen flex flex-col items-center pt-6 bg-transparent text-foreground">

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
                {skill.list.map(item => {
                  const active = selected?.category === skill.category && selected.name === item;
                  return related(item).length ? (
                    <button key={item} aria-expanded={active} className="skill-chip"
                      onClick={() => setSelected(active ? undefined : {category:skill.category, name:item})}>
                      {item}
                    </button>
                  ) : <span key={item} className="skill-chip">{item}</span>;
                })}
                {selected?.category === skill.category && (
                  <div className="skill-links" aria-live="polite">
                    <strong>{selected.name}</strong>
                    {related(selected.name).map(item => (
                      <a key={item.detail + item.title} href={item.url} target="_blank" rel="noopener noreferrer">
                        <small>{item.detail}</small>{item.title} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
