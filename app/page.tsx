"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, JSX } from "react";
import { LinkIcon } from "lucide-react";
import { motion } from "framer-motion";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillBadge from "@/components/SkillBadge";
import { skills, projects, workExperience, socialLinks, getSocialIcon } from "@/lib/data";
import { useTheme } from "next-themes";


export default function Home(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { theme } = useTheme();
  const toggleMenu = (): void => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <div className="min-h-screen flex flex-col items-center p-6 bg-transparent text-foreground">
        {/* Navigation Bar - Dropdown Menu */}

        {/* <div className="fixed top-5 left-0 right-0 flex justify-center z-40 transition-all duration-300 ease-in-out transform">
          <div className="w-full max-w-3xl flex justify-between items-center p-4 mx-6 mb-6 bg-white dark:bg-zinc-950 border border-white/20 dark:border-black/20 rounded-lg shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center gap-4">
              <h1 className="text-md font-semibold shining-text">Starfield</h1>
            </div>
            <div className="hidden md:flex space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className="hover:text-gray-600 dark:hover:text-gray-300 hover:underline transition-colors text-sm font-medium"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <ModeToggle />
              <button
                id="menu-button"
                className="md:hidden"
                onClick={toggleMenu}
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div> */}
        <NavBar />

        {/* Mobile Navigation Menu */}
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-24 mb-4"
        >
          <p className="text-muted-foreground">Hey there, I'm</p>
          <div className="flex items-center justify-center">
            <Image
              src="/images/iyel4h.jpg"
              alt="Profile"
              width={200}
              height={200}
              className="rounded-full m-4"
              />
          </div>
          <h1 className="text-3xl font-extrabold">Farhan Khan</h1>
             
          <p className="text-left w-full max-w-lg p-6 bg-transparent backdrop-blur-lg rounded-xl shadow-md">
            I am a Software Engineer at CSIR-CRRI, Technical Advisor at Hillview
            Global, and Computer Science graduate passionate about building
            high-performance web applications, Linux-based web servers, and
            AI-driven solutions.
          </p>
        </motion.div>
      <motion.div
        className="flex gap-4 w-full max-w-xl sm:max-w-sm md:max-w-lg items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {socialLinks.map((link) => (
          <Link
            key={link.name}
            href={link.url}
            className="rounded-full hover:bg-muted-foreground/20 dark:hover:bg-muted-foreground/40 transition-all ease-in-out transform scale-100 hover:scale-105"
          >
            {getSocialIcon(link.iconName)}
          </Link>
        ))}
      </motion.div>

      <button className="inline-flex m-6 items-center gap-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-400 px-3 py-1 rounded-full text-sm font-medium hover:bg-green-200 dark:hover:bg-green-700 transition-colors whitespace-nowrap">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        Available
      </button>

        {/* Work Experience */}
        <motion.h1
          className="text-2xl font-semibold mt-8 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Work Experience
        </motion.h1>
        {workExperience.map((experience) => (
          <motion.section
            key={experience.company}
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ scale: 1.02 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="border-border w-full max-w-lg m-4 bg-transparent backdrop-blur-lg rounded-xl shadow-md p-4 hover:shadow-lg hover:border-muted-foreground/30 dark:hover:border-muted-foreground/50 transition-all cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <Image
                src={experience.logo}
                alt={experience.company}
                width={50}
                height={50}
                className="rounded-full shrink-0 object-cover bg-white"
              />
              <div>
                {experience.url && experience.url !== "#" ? (
                  <Link href={experience.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    <p className="text-lg font-medium">{experience.company}</p>
                  </Link>
                ) : (
                  <p className="text-lg font-medium">{experience.company}</p>
                )}
                <p className="text-sm font-semibold text-muted-foreground">
                  {experience.jobTitle}
                  {experience.employmentType ? ` · ${experience.employmentType}` : ""}
                </p>
                <p className="text-sm text-muted-foreground">
                  {experience.duration}
                  {experience.location ? ` · ${experience.location}` : ""}
                </p>
                {experience.description && (
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                    {experience.description}
                  </p>
                )}
              </div>
            </div>
          </motion.section>
        ))}

        {/* Projects */}
        <motion.h1
          className="text-2xl mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Projects
        </motion.h1>
        {projects.map((project) => (
          <motion.section
            key={project.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="border-border w-full max-w-lg m-4 bg-transparent backdrop-blur-lg rounded-xl shadow-md p-4"
          >
            <div className="relative w-full h-40 rounded-lg overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4">
              <Link href={project.url}>
                <p className="text-lg hover:underline font-medium">
                  {project.title}
                </p>
                <div className="flex gap-2">
                  {project.techStack?.map((tech) => (
                    <p
                      key={tech}
                      className="text-xs bg-muted text-muted-foreground rounded-sm p-1"
                    >
                      {tech}
                    </p>
                  ))}
                </div>
              </Link>
             <p className="text-sm mt-2 font-semibold text-muted-foreground">
                {project.description}
              </p>
             <div className="mt-4 flex gap-4">
              <Link href={project.url} className="rotate-0 hover:rotate-45 transition-all ease-in-out transform"><LinkIcon/></Link>
             </div>
            </div>
          </motion.section>
        ))}

        {/* Skills */}
        <motion.h1
          className="text-2xl mt-8 font-semibold mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Skills
        </motion.h1>
        <motion.div
          className="flex flex-wrap gap-4 mx-6 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {skills.map((skill) => (
            <SkillBadge key={skill.name} skill={skill} />
          ))}
        </motion.div>

        <Footer />
      </div>
    </>
  );
}
