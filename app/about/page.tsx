"use client";
import { motion } from "framer-motion";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JSX } from "react/jsx-runtime";

export default function About(): JSX.Element {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center p-6 bg-transparent text-foreground">
        {/* Navigation Bar */}
        <NavBar />

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-20 mb-8 w-full max-w-3xl px-4"
        >
          <h1 className="text-3xl font-extrabold">About Me</h1>

          <p className="text-left mt-6 text-lg leading-relaxed">
            I am a Computer Science graduate (<strong>B.Tech, 2026</strong>),
            currently working as a{" "}
            <strong>Software Engineer at CSIR-CRRI</strong> and{" "}
            <strong>Technical Advisor at Hillview Global</strong>. I enjoy
            solving complex problems and building
            <strong> high-performance web applications</strong>, Linux-based web
            servers, and <strong>AI-driven solutions</strong>.
          </p>

          <p className="text-left mt-4 text-lg leading-relaxed">
            Whether it's designing seamless UI/UX, optimizing backend
            performance, or experimenting with cutting-edge machine learning
            models, I find joy in every step of the process. I am always eager
            to learn new technologies and collaborate with like-minded
            individuals.
          </p>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-3xl bg-transparent backdrop-blur-lg rounded-xl shadow-md p-6 border border-border"
        >
          <h2 className="text-2xl font-semibold mb-4">My Journey</h2>

          <p className="text-lg leading-relaxed">
            I started my tech journey in <strong>2022</strong> with web
            development. By <strong>2023</strong>, I had built my first{" "}
            <strong> full-stack application</strong>. Since then, I have worked
            with multiple organizations, gaining experience in building scalable
            solutions.
          </p>

          <p className="text-lg leading-relaxed mt-4">
            Previously, I worked as a Full Stack Developer at{" "}
            <strong>Vizack Enterprises</strong> and <strong>Edslash</strong>,
            and founded <strong>Spark Club</strong> to bring together student
            developers who share a passion for technology. Today, I build
            responsive web applications and Linux-based web servers at{" "}
            <strong>Central Road Research Institute (CSIR-CRRI)</strong> while
            advising on system architecture and scalable web engineering at{" "}
            <strong>Hillview Global</strong>.
          </p>
        </motion.div>

        {/* Interests Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-3xl mt-8"
        >
          <h2 className="text-2xl font-semibold mb-4">What Excites Me?</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-lg">
            <span className="bg-muted text-muted-foreground p-2 rounded-lg text-center">
              Web Development
            </span>
            <span className="bg-muted text-muted-foreground p-2 rounded-lg text-center">
              Machine Learning
            </span>
            <span className="bg-muted text-muted-foreground p-2 rounded-lg text-center">
              UI/UX Design
            </span>
            <span className="bg-muted text-muted-foreground p-2 rounded-lg text-center">
              Automating Workflows
            </span>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="w-full max-w-3xl mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Let's Connect</h2>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="https://twitter.com/Farhankhan_twt"
              className="bg-muted text-muted-foreground rounded-full hover:bg-muted-foreground/20 transition p-3 text-sm text-center w-28"
            >
              Twitter
            </Link>
            <Link
              href="https://www.linkedin.com/in/farhan-khan-71a857296/"
              className="bg-muted text-muted-foreground rounded-full hover:bg-muted-foreground/20 transition p-3 text-sm text-center w-28"
            >
              LinkedIn
            </Link>
            <Link
              href="https://github.com/farhankhan197"
              className="bg-muted text-muted-foreground rounded-full hover:bg-muted-foreground/20 transition p-3 text-sm text-center w-28"
            >
              GitHub
            </Link>
            <Link
              href="https://leetcode.com/farhankhan19"
              className="bg-muted text-muted-foreground rounded-full hover:bg-muted-foreground/20 transition p-3 text-sm text-center w-28"
            >
              LeetCode
            </Link>
          </div>
        </motion.div>

        <Footer />
      </div>
    </>
  );
}
