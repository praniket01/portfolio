"use client";
import React from "react";
import { ustThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";
import { Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      Title: "CookIQ — Your Smart Recipe Companion",
      Description:
        "CookIQ helps users turn everyday ingredients into creative dishes — making home cooking simpler, smarter, and more enjoyable. It also tracks calorie and protein intake per recipe based on user input such as weight, height, and age.",
      Stack: "React Native (Expo), Firebase, Prisma",
      Git: "https://github.com/praniket01/CookIQ/releases/tag/CookIQ-app",
    },
    {
      Title: "BuddyChat",
      Description:
        "A full-stack real-time chat platform where users can create personalized profiles, discover new connections, add friends, and chat seamlessly.",
      Stack: "MongoDB, Express.js, React.js, Node.js, Stream Chat API",
      Git: "https://buddychat-2ptu.onrender.com",
    },
  ];

  const { navbarBg } = ustThemeContext();
  const textColor =
    navbarBg === "bg-light-gradient" ? "text-gray-900" : "text-cyan-100";
  const headingTextColor =
    navbarBg === "bg-light-gradient" ? "text-emerald-900" : "text-cyan-200";
  const workTitleColor =
    navbarBg === "bg-light-gradient" ? "text-emerald-800" : "text-cyan-100";

  return (
    <section
      className={`min-h-screen pt-20 px-6 sm:px-10 lg:px-16 transition-colors duration-500`}
    >
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Page Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`text-lg ${headingTextColor} md:text-5xl mb-15 tracking-tight`}
        >
          My Projects ✨
        </motion.h1>

        {/* Projects List */}
        <motion.div
          className="space-y-15"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2,
              },
            },
          }}
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
              variants={{
                hidden: { opacity: 0, y: 60 },
                visible: { opacity: 1, y: 0 },
              }}
              className="border-l-4  pl-6 py-4 bg-opacity-50 rounded-md"
            >
              <h2
                className={`text-2xl md:text-3xl font-semibold mb-2 ${workTitleColor}`}
              >
                {project.Title}
              </h2>
              <p className={`text-base md:text-lg mb-2 ${textColor}`}>
                {project.Description}
              </p>
              <p className="text-md italic mb-3">
                <strong>Tech Stack:</strong> {project.Stack}
              </p>
              <a
                href={project.Git}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-md  transition"
              >
                <Github className="h-5 w-5 mr-2" /> View Project
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
