"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // 1. Check LocalStorage
        const saved = localStorage.getItem('theme') as Theme;
        if (saved) {
            setTheme(saved);
        } else {
            // 2. Check System Preference
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                setTheme('dark');
            }
        }
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        // Apply to document
        document.documentElement.setAttribute('data-theme', theme);
        // Persist
        localStorage.setItem('theme', theme);
    }, [theme, mounted]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    // CRITICAL FIX: Always render Provider.
    // We do not return just children if !mounted, because children (like Navbar) 
    // rely on useTheme() immediately.
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within ThemeProvider");
    return context;
};
