import { useTheme } from 'next-themes';
import React, { useEffect, useState } from 'react'
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, [])

    if (!mounted) return null;

    return (
        <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {
                theme == "dark" ? (
                    <Sun className='h-[1.2rem] w-[1.2rem]' />
                ) : (
                    <Moon className='h-[1.2rem] w-[1.2rem]' />
                )
            }
            <span className='sr-only'></span>
        </button>
    )
}

export default ThemeToggle