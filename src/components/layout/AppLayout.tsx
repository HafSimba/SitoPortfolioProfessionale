import { Suspense, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import '../../i18n';
import { useTheme } from '../../hooks/useTheme';
import { AIChatProvider } from '../../context/AIChatContext';

/* ── Pages ── */
import Home from '../../pages/Home';
import Work from '../../pages/Work';
import WorkDetail from '../../pages/work/WorkDetail';
import About from '../../pages/About';
import Contact from '../../pages/Contact';

/* ── Layout ── */
import { RootLayout } from './RootLayout';

/* ============================================================
   Theme context — consumed by ThemeToggle button
   ============================================================ */
interface ThemeCtx {
    theme: string;
    toggleTheme: () => void;
}
export const ThemeContext = createContext<ThemeCtx>({
    theme: 'light',
    toggleTheme: () => { },
});
export const useThemeContext = () => useContext(ThemeContext);

/* ============================================================
   Router
   ============================================================ */
function AppRoutes() {
    return (
        <Suspense fallback={null}>
            <Routes>
                {/* English routes */}
                <Route path="/" element={<RootLayout />}>
                    <Route index element={<Home />} />
                    <Route path="work" element={<Work />} />
                    <Route path="work/:id" element={<WorkDetail />} />
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={<Contact />} />
                </Route>

                {/* English routes — secondary language via /en/ prefix */}
                <Route path="/en" element={<RootLayout />}>
                    <Route index element={<Home />} />
                    <Route path="work" element={<Work />} />
                    <Route path="work/:id" element={<WorkDetail />} />
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={<Contact />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Suspense>
    );
}

/* ============================================================
   Root — Providers
   ============================================================ */
export default function AppLayout() {
    const [theme, toggleTheme] = useTheme();

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <AIChatProvider>
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </AIChatProvider>
        </ThemeContext.Provider>
    );
}
