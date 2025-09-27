"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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
        <nav className="w-full shadow-md fixed top-0 left-0 flex">
            <div className="max-w-7xl mx-auto px-4 justify-between items-center h-16">
                <Link href="/" className="text-2xl font-bold text-blue-600 flex">Praniket Bodke</Link>
                <div className="hidden md:flex space-x-4">
                    {navLinks.map((link) => (
                        <Link key={link.name} 
                        href={link.path} 
                        className={`text-lg ${pathname === link.path ? "text-blue-600" : "text-gray-600"}`}>
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
           
        </nav>
)

}