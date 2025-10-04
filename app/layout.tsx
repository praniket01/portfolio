"use client";

import { useTheme } from "next-themes";
import { ustThemeContext } from "./context/ThemeContext";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/app/context/ThemeContext";
import CustomFooter from "@/components/footer";

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { navbarBg } = ustThemeContext();
  const textcolor = navbarBg === "bg-light-gradient" ? "text-gray-900" : "text-white";
  return (
    <main
      suppressHydrationWarning
      className={`min-h-screen transition-colors ${navbarBg} ${textcolor}`}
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
            <main className="mt-26">{children}</main>
            <CustomFooter />
          </ThemeWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
