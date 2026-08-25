import { Suspense, lazy, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// i18n is bootstrapped once in main.tsx — do NOT re-import here
import { useTheme } from '../../hooks/useTheme';
import { AIChatProvider } from '../../context/AIChatContext';

/* ── Pages (lazy loaded — each page gets its own chunk) ── */
const Home = lazy(() => import('../../pages/Home'));
const Work = lazy(() => import('../../pages/Work'));
const WorkDetail = lazy(() => import('../../pages/work/WorkDetail'));
const PrivProject = lazy(() => import('../../pages/projects/PrivProject'));
const About = lazy(() => import('../../pages/About'));
const Contact = lazy(() => import('../../pages/Contact'));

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
                    <Route path="projects/priv" element={<PrivProject />} />
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={<Contact />} />
                </Route>

                {/* English routes — secondary language via /en/ prefix */}
                <Route path="/en" element={<RootLayout />}>
                    <Route index element={<Home />} />
                    <Route path="work" element={<Work />} />
                    <Route path="work/:id" element={<WorkDetail />} />
                    <Route path="projects/priv" element={<PrivProject />} />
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
