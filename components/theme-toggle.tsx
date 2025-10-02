"use client";

import { useTheme } from "next-themes";
import { ustThemeContext } from "@/app/context/ThemeContext";
import { Sun, Moon } from "lucide-react";
import React, { useEffect, useState } from "react";

const ThemeToggle = () => {
  const { theme, setTheme, systemTheme } = useTheme();
  const { navbarBg,setNavbarBg } = ustThemeContext(); 
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // resolve actual theme

  const themeclick = () => {
    if(navbarBg == "bg-light-gradient") setNavbarBg("bg-dark-gradient")
      else setNavbarBg("bg-light-gradient");

  }
  return (
    <button
      onClick={themeclick}
      className={`p-2 rounded-full transition-colors duration-300 hover:bg-white/20 dark:hover:bg-black/20`}
    >
      {navbarBg === "bg-dark-gradient" ? (
        <Sun className="h-5 w-5 text-yellow-400" />
      ) : (
        <Moon className="h-5 w-5 text-purple-600" />
      )}
      <span className="sr-only">Toggle Theme</span>
    </button>
  );
};

export default ThemeToggle;
