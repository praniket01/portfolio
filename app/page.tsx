"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ustThemeContext } from "./context/ThemeContext";

export default function Home() {
  const [showHeading, setShowHeading] = useState(false);
  const { theme } = useTheme();
  const {navbarBg} = ustThemeContext();
  const [mounted, setMounted] = useState(false);
  const [showParagraph,setShowParagraph] = useState(false);

  const paragraphs = [
    "I am a Software Developer with a passion for building scalable and efficient web applications. I specialize in Web Development, and I thrive on creating seamless user experiences combined with clean, maintainable code.",
    "Problem-solving is at the core of my development philosophy. I have actively honed my skills by solving over 100+ LeetCode challenges, strengthening my fundamentals in Data Structures and Algorithms to write optimized, high-performance code.",
    "Outside of programming, I enjoy exploring creative pursuits, watching movies, and discovering new interests. I strive to bring the same creativity and dedication from my personal hobbies into every project I work on.",
    "I am actively looking for opportunities to contribute to challenging projects where I can grow as a developer and deliver meaningful impact.",
  ];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (mounted) {
      const timer = setTimeout(() => {setShowHeading(true); setShowParagraph(true)}, 800);
      return () => clearTimeout(timer);
    }
  }, [mounted]);

  if (!mounted) return null; 



  const textColor = navbarBg === "bg-light-gradient" ? "text-gray-900" : "text-white";

  return (
    <section className={`min-h-screen pt-20 px-4 sm:px-6 lg:px-8`}>
      <div className={`max-w-4xl mx-auto ${textColor} space-y-8`}>
        {/* Heading */}
        <h1
          className={`text-4xl md:text-5xl font-extrabold mb-4 transform transition-all duration-700 ${
            showHeading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Hello All 👋
        </h1>

        {/* Paragraphs */}
        {showParagraph && paragraphs.map((text, i) => (
          <p
            key={i}
            className={`text-lg md:text-xl leading-relaxed transform transition-all duration-600 ${
              showHeading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{ transitionDelay: `${i * 10}ms` }}
          >
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}
