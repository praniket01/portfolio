
"use client";

import { motion } from "framer-motion";
import {
  Github,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { ustThemeContext } from "../context/ThemeContext";

const projects = [
  {
    number: "01",
    title: "GrowBank",
    category: "Banking & Backend Engineering",
    description:
      "Built a banking backend with secure authentication, ledger-based fund transfers, and transaction management. Implemented MongoDB transactions, idempotency keys, and OAuth2 email notifications to ensure reliable and consistent financial operations.",
    stack: ["Node.js", "Express", "MongoDB", "JWT", "OAuth2", "Docker"],
    link: "https://github.com/praniket01/GrowBank-Backend",
    linkLabel: "View source code",
    type: "github",
  },
  {
    number: "02",
    title: "TalentMesh",
    category: "Microservices & Full Stack Development",
    description:
      "Developed a skill-based resource allocation platform using a microservices architecture, enabling managers to find employees based on skill sets, request resource allocations, and manage project assignments through an approval workflow.",
    stack: [".NET 10", "ASP.NET Core", "Angular", "PostgreSQL", "JWT", "Microservices"],
    link: "https://github.com/praniket01/TalentMesh",
    linkLabel: "View source code",
    type: "github",
  },
  {
    number: "03",
    title: "NZWalks",
    category: "Full Stack Web Application",
    description:
      "Built a full-stack web application for discovering and exploring walking trails, featuring search, filtering, pagination, and trail management. Implemented JWT-based authentication with role-based access control and reusable React components.",
    stack: ["ASP.NET Core", "C#", "React", "TypeScript", "SQL", "JWT"],
    link: "https://nz-walks-olive.vercel.app",
    linkLabel: "View live application",
    type: "live",
  },
];

export default function Projects() {
  const { navbarBg } = ustThemeContext();
  const isLight = navbarBg === "bg-light-gradient";

  const textColor = isLight ? "text-[#292A27]" : "text-[#E8ECE8]";
  const mutedColor = isLight ? "text-[#777970]" : "text-[#A4ADA6]";
  const accentColor = isLight ? "text-[#687C65]" : "text-[#A5C5A0]";
  const borderColor = isLight ? "border-[#DFDFD5]" : "border-[#343D37]";
  const tagBg = isLight ? "bg-[#EBEDE6]" : "bg-[#252E29]";

  return (
    <main
      className={`min-h-screen pt-32 pb-20 px-6 sm:px-10 lg:px-16 ${
        isLight ? "bg-[#F5F4EF]" : "bg-[#171B19]"
      }`}
    >
      <div className="max-w-5xl mx-auto">

        {/* Page Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className={`text-sm uppercase tracking-[0.2em] mb-5 ${accentColor}`}>
            Selected Work · 2024 — 2026
          </p>

          <h1 className={`text-4xl md:text-5xl font-semibold tracking-tight ${textColor}`}>
            Things I've built.
          </h1>

          <p className={`mt-6 max-w-2xl text-lg leading-8 ${mutedColor}`}>
            A collection of projects I've worked on to explore ideas,
            strengthen my engineering skills, and turn concepts into
            working applications.
          </p>
        </motion.div>

        {/* Project List */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.15 }}
              className={`grid grid-cols-1 md:grid-cols-[90px_1fr] gap-5 md:gap-8 py-10 border-t ${borderColor}`}
            >
              {/* Project Number */}
              <span className={`text-sm tracking-widest ${mutedColor}`}>
                {project.number} /
              </span>

              <div>
                <p className={`text-xs uppercase tracking-[0.15em] mb-3 ${accentColor}`}>
                  {project.category}
                </p>

                <h2 className={`text-2xl md:text-3xl font-semibold ${textColor}`}>
                  {project.title}
                </h2>

                <p className={`mt-5 max-w-3xl text-base md:text-lg leading-8 ${mutedColor}`}>
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium ${tagBg} ${mutedColor}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 mt-7 text-sm font-medium ${accentColor} hover:opacity-70 transition-opacity`}
                >
                  {project.type === "github" ? (
                    <Github size={17} />
                  ) : (
                    <ExternalLink size={17} />
                  )}

                  {project.linkLabel}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Note */}
        <div className={`border-t ${borderColor} pt-8 mt-4`}>
          <p className={`text-sm ${mutedColor}`}>
            Always experimenting, building, and learning something new.
          </p>
        </div>
      </div>
    </main>
  );
}
