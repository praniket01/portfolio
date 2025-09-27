"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./theme-toggle";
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
    return (
        <nav className="w-full shadow-md fixed bg-transparent top-0 left-0">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
                <Link href="/" className="ml-6 mt-4 text-2xl font-bold text-blue-600 flex">Praniket Bodke</Link>

                <div className="flex items-center space-x-6">
                    <div className="hidden md:flex space-x-6">
                        {navLinks.map((link) => (
                            <Link key={link.name}
                                href={link.path}
                                className={`text-lg ${pathname === link.path ? "text-blue-600" : "text-gray-600"}`}>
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