"use client";

import { useTheme } from "next-themes";
import { ustThemeContext } from "@/app/context/ThemeContext";
import { Sun,SunIcon, Moon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Switch } from "./animate-ui/components/radix/switch";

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
    <Switch
      onClick={themeclick}
      startIcon={<SunIcon className="h-8 w-5"/>}
      endIcon={<Moon className="h-8 w-5"/>}
      className={`transition-colors duration-300 p-1`}
    >
      <span className="sr-only">Toggle Theme</span>
    </Switch>
  );
};

export default ThemeToggle;
