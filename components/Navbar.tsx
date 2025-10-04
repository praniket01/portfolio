"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./theme-toggle";
import { ustThemeContext } from "@/app/context/ThemeContext";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Education", path: "/education" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
    { name: "Contact", path: "/contact" }
]

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const {navbarBg} = ustThemeContext();

    const textColor = navbarBg === "bg-light-gradient" ? "text-gray-900" : "text-white"
    return (
        <nav className={`w-full z-2 shadow-lg fixed top-0 left-0 ${navbarBg}`}>
            <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-26">
                <Link href="/" className="text-5xl">Praniket Bodke</Link>

                <div className="flex items-center space-x-6">
                    <div className={`hidden md:flex space-x-6 ${textColor}`}>
                        {navLinks.map((link) => (
                            <Link key={link.name}
                                href={link.path}
                                className={`text-lg ${pathname === link.path ? "text-blue-600" : textColor}`}>
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <ThemeToggle />

                </div>
            </div>

        </nav>
    )

}