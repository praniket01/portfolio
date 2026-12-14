
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Code2,
  Layers3,
  Braces,
} from "lucide-react";

import CustomFooter from "@/components/footer";
import { ustThemeContext } from "./context/ThemeContext";

export default function Home() {
  const { navbarBg } = ustThemeContext();

  const isLight = navbarBg === "bg-light-gradient";

  const textColor = isLight ? "text-[#292A27]" : "text-[#E8ECE8]";
  const mutedColor = isLight ? "text-[#777970]" : "text-[#A4ADA6]";
  const accentColor = isLight ? "text-[#687C65]" : "text-[#A5C5A0]";
  const borderColor = isLight ? "border-[#DFDFD5]" : "border-[#343D37]";

  const highlights = [
    {
      icon: Code2,
      title: "Problem Solving",
      description: "300+ LeetCode problems solved",
    },
    {
      icon: Layers3,
      title: "Development",
      description: ".NET & Full Stack Development",
    },
    {
      icon: Braces,
      title: "Always Learning",
      description: "Exploring new technologies",
    },
  ];

  return (
    <main
      className={`min-h-screen pt-32 px-6 sm:px-10 lg:px-16 transition-colors duration-500 ${
        isLight ? "bg-[#F5F4EF]" : "bg-[#171B19]"
      }`}
    >
      <div className="max-w-5xl mx-auto">

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.8fr] gap-12 lg:gap-20 items-center"
        >
          <div>
            <p
              className={`text-sm font-medium tracking-[0.2em] uppercase mb-6 ${accentColor}`}
            >
              Software Developer · India
            </p>

            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight ${textColor}`}
            >
              Building things for the web,
              <span className={`block ${accentColor}`}>
                one problem at a time.
              </span>
            </h1>

            <p
              className={`mt-8 text-lg leading-8 max-w-2xl ${mutedColor}`}
            >
              Hey, I'm Praniket. I enjoy turning ideas into practical
              applications, solving interesting problems, and understanding
              how things work behind the scenes.
            </p>

            <p
              className={`mt-5 text-base leading-7 max-w-2xl ${mutedColor}`}
            >
              My work primarily revolves around .NET and web development.
              I'm passionate about writing maintainable code, learning
              new technologies, and building software that makes a difference.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-5 mt-9">
              <Link
                href="/projects"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                  isLight
                    ? "bg-[#687C65] text-white hover:bg-[#53664F]"
                    : "bg-[#A5C5A0] text-[#171B19] hover:bg-[#BDD5B8]"
                }`}
              >
                Explore my work
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${textColor} hover:${accentColor}`}
              >
                Get in touch
                <ArrowUpRight size={17} />
              </Link>
            </div>

            {/* Social Links */}
            <div className={`flex items-center gap-5 mt-10 ${mutedColor}`}>
              <a
                href="https://github.com/praniket01"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-[#687C65] transition-colors"
              >
                <Github size={21} />
              </a>

              <span className="text-xs">|</span>

              <span className="text-sm">
                Always curious. Always learning.
              </span>
            </div>
          </div>

          {/* Right Side Introduction Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`border ${borderColor} rounded-xl p-7 sm:p-8`}
          >
            <p className={`text-sm uppercase tracking-widest ${mutedColor}`}>
              A little about me
            </p>

            <div className="mt-8 space-y-8">
              <div>
                <h2 className={`text-4xl font-semibold ${textColor}`}>
                  300+
                </h2>
                <p className={`mt-2 text-sm ${mutedColor}`}>
                  LeetCode problems solved
                </p>
              </div>

              <div className={`border-t ${borderColor}`} />

              <div>
                <h2 className={`text-xl font-semibold ${textColor}`}>
                  .NET & Web
                </h2>
                <p className={`mt-2 text-sm ${mutedColor}`}>
                  Building full-stack applications
                </p>
              </div>

              <div className={`border-t ${borderColor}`} />

              <div>
                <h2 className={`text-xl font-semibold ${textColor}`}>
                  Curiosity-driven
                </h2>
                <p className={`mt-2 text-sm ${mutedColor}`}>
                  Exploring software engineering and AI
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Highlights */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className={`mt-28 pt-10 pb-14 border-t ${borderColor}`}
        >
          <p
            className={`text-sm uppercase tracking-[0.18em] mb-8 ${mutedColor}`}
          >
            What drives me
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.12 }}
                  className="flex gap-4"
                >
                  <div className={`mt-1 ${accentColor}`}>
                    <Icon size={22} strokeWidth={1.6} />
                  </div>

                  <div>
                    <h3 className={`font-semibold ${textColor}`}>
                      {item.title}
                    </h3>
                    <p className={`text-sm mt-2 ${mutedColor}`}>
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Personal Note */}
        <section className={`pb-16 border-t ${borderColor} pt-10`}>
          <p className={`text-lg leading-8 max-w-3xl ${mutedColor}`}>
            Outside of development, I enjoy movies, exploring creative
            interests, and discovering new things. I believe curiosity
            is just as important as technical knowledge.
          </p>
        </section>
      </div>

      <CustomFooter />
    </main>
  );
}
