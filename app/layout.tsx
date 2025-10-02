"use client";

import { useTheme } from "next-themes";
import {  ustThemeContext } from "./context/ThemeContext";
import "./globals.css";
import Navbar from "@/components/Navbar";
import {ThemeProvider} from "@/app/context/ThemeContext"

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { theme, systemTheme } = useTheme();
  const {navbarBg} = ustThemeContext();
  return (
    <main suppressHydrationWarning
      className={`min-h-screen transition-colors duration-300 ${navbarBg}`}
    >
      {children}
    </main>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <ThemeWrapper>
            <Navbar />
            <main className="mt-26">
              {children}
            </main>
          </ThemeWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
