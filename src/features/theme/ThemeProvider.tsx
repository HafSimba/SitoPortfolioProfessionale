import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeContext, type Theme } from './theme-context';

const STORAGE_KEY = 'portfolio-theme:v1';
const LEGACY_STORAGE_KEY = 'sharlee-theme';

function readTheme(): Theme {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
            ?? localStorage.getItem(LEGACY_STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') return stored;
    } catch {
        // Storage can be unavailable in private browsing.
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState(readTheme);
    const toggleTheme = useCallback(() => {
        setTheme((current) => current === 'light' ? 'dark' : 'light');
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch {
            // The visual theme still works when persistence is unavailable.
        }
    }, [theme]);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
