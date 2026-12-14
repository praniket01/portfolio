
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ustThemeContext } from "../context/ThemeContext";

const works = [
  {
    year: "2026",
    period: "Oct 2026 — Nov 2026",
    title: "Hacktoberfest",
    category: "Open Source Contribution",
    description:
      "Participated in Hacktoberfest, exploring real-world codebases, contributing to open-source projects, and gaining experience with collaborative development practices.",
  },
  {
    year: "2025 — Present",
    period: "Sep 2025 — Present",
    title: "300+ DSA Problems Solved",
    category: "Problem Solving",
    description:
      "Solved 300+ LeetCode problems to strengthen my Data Structures and Algorithms fundamentals, improve logical thinking, and develop more efficient solutions.",
    link: "https://leetcode.com/",
    linkLabel: "Visit LeetCode",
  },
  {
    year: "2025",
    period: "Mar 2025 — Apr 2025",
    title: "MetaMove Hackathon",
    category: "Blockchain & DeFi",
    description:
      "Developed a centralized DeFi platform that allows users to stake and unstake tokens, create and manage wallets, and explore AI-powered strategies for yield optimization.",
  },
  {
    year: "2023 — 2024",
    period: "Nov 2023 — Jan 2024",
    title: "DataverseOS Hackathon",
    category: "Web3 & Decentralized Applications",
    description:
      "Developed a decentralized Substack-inspired platform on DataverseOS, allowing users to connect wallets, create profiles, subscribe to creators, and make gasless donations with personalized messages.",
  },
];

export default function History() {
  const { navbarBg } = ustThemeContext();
  const isLight = navbarBg === "bg-light-gradient";

  const textColor = isLight ? "text-[#292A27]" : "text-[#E8ECE8]";
  const mutedColor = isLight ? "text-[#777970]" : "text-[#A4ADA6]";
  const accentColor = isLight ? "text-[#687C65]" : "text-[#A5C5A0]";
  const borderColor = isLight ? "border-[#DFDFD5]" : "border-[#343D37]";
  const markerBg = isLight ? "bg-[#687C65]" : "bg-[#A5C5A0]";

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
            Experience & Milestones
          </p>

          <h1 className={`text-4xl md:text-5xl font-semibold tracking-tight ${textColor}`}>
            My journey so far.
          </h1>

          <p className={`mt-6 max-w-2xl text-lg leading-8 ${mutedColor}`}>
            A few milestones, challenges, and experiences that have
            shaped the way I approach software development and
            continuous learning.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className={`border-t ${borderColor}`}>
          {works.map((work, index) => (
            <motion.article
              key={work.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.15 }}
              className={`grid grid-cols-1 md:grid-cols-[180px_1fr] gap-5 md:gap-12 py-10 border-b ${borderColor}`}
            >
              {/* Timeline Date */}
              <div>
                <p className={`text-sm font-semibold ${accentColor}`}>
                  {work.year}
                </p>

                <p className={`text-xs mt-2 ${mutedColor}`}>
                  {work.period}
                </p>
              </div>

              {/* Timeline Content */}
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`w-2 h-2 rounded-full ${markerBg}`} />

                  <p className={`text-xs uppercase tracking-[0.15em] ${accentColor}`}>
                    {work.category}
                  </p>
                </div>

                <h2 className={`text-xl md:text-2xl font-semibold ${textColor}`}>
                  {work.title}
                </h2>

                <p className={`mt-4 max-w-3xl text-base leading-8 ${mutedColor}`}>
                  {work.description}
                </p>

                {work.link && (
                  <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 mt-5 text-sm font-medium ${accentColor} hover:opacity-70 transition-opacity`}
                  >
                    {work.linkLabel}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Note */}
        <div className="pt-8">
          <p className={`text-sm ${mutedColor}`}>
            Every experience is another opportunity to learn something new.
          </p>
        </div>

      </div>
    </main>
  );
}
