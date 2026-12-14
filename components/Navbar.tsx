
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import ThemeToggle from "./theme-toggle";
import { ustThemeContext } from "@/app/context/ThemeContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();
  const { navbarBg } = ustThemeContext();

  const isLight = navbarBg === "bg-light-gradient";

  const textColor = isLight ? "text-[#292A27]" : "text-[#E8ECE8]";
  const mutedColor = isLight ? "text-[#777970]" : "text-[#A4ADA6]";
  const accentColor = isLight ? "text-[#687C65]" : "text-[#A5C5A0]";
  const borderColor = isLight ? "border-[#DFDFD5]" : "border-[#343D37]";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-300 ${navbarBg} ${borderColor}`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between h-20">

          {/* Brand */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`text-xl sm:text-2xl font-semibold tracking-tight ${textColor}`}
          >
            Praniket<span className={accentColor}>.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;

              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`relative text-sm font-medium transition-colors duration-200 ${
                    isActive ? accentColor : mutedColor
                  } hover:text-[#687C65]`}
                >
                  {link.name}

                  {isActive && (
                    <span
                      className={`absolute -bottom-2 left-0 w-full h-[2px] rounded-full ${
                        isLight ? "bg-[#687C65]" : "bg-[#A5C5A0]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}

            <ThemeToggle />
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-4">
            <ThemeToggle />

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className={textColor}
            >
              {isOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            className={`md:hidden py-5 border-t ${borderColor}`}
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;

                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm font-medium ${
                      isActive ? accentColor : textColor
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
