"use client";
import { JSX } from "react";
import { motion } from "framer-motion";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { skillCategories } from "@/lib/data";

export default function SkillsView(): JSX.Element {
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
            Skills
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mt-2">
            Technologies, infrastructure, and core CS fundamentals I work with regularly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((skill, index) => (
            <motion.section
              key={skill.category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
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
            </motion.section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
