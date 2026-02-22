import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence } from 'framer-motion';

import { Header } from './Header';
import { Footer } from './Footer';
import { CustomCursor } from '../cursor/CustomCursor';
import { WebGLBackground, getShapeKey, type ShapeKey } from '../canvas/WebGLBackground';
import { AIChat } from '../ai/AIChat';
import { useLenis } from '../../hooks/useLenis';
import { useAIChat } from '../../context/AIChatContext';
import { useThemeContext } from './AppLayout';

/* Pages where we pause the WebGL canvas to save GPU resources */
// (removed — canvas visible on all pages)

export function RootLayout() {
    const location = useLocation();
    const { i18n } = useTranslation();
    const { chatOpen, pulsingRef } = useAIChat();
    const { theme } = useThemeContext();

    // Keep a ref to current theme so the WebGL loop reads it without re-renders
    const themeRef = useRef(theme);
    useEffect(() => { themeRef.current = theme; }, [theme]);

    // Shape ref — updated on every route change, read inside the WebGL RAF loop
    const shapeRef = useRef<ShapeKey>(getShapeKey(location.pathname));
    useEffect(() => {
        shapeRef.current = getShapeKey(location.pathname);
    }, [location.pathname]);

    const lang = location.pathname.startsWith('/en') ? 'en' : 'it';

    /* Sync i18next language from URL prefix */
    useEffect(() => {
        if (i18n.language !== lang) {
            i18n.changeLanguage(lang);
        }
    }, [location.pathname, i18n, lang]);

    /* Boot smooth scroll */
    useLenis();

    return (
        <>
            <p className="sr-only" aria-live="polite">
                Portfolio di Gianluca Giaffreda — Gian
            </p>

            <WebGLBackground pulsingRef={pulsingRef} themeRef={themeRef} shapeRef={shapeRef} />

            <CustomCursor />

            <div className="site-wrapper">
                <Header />
                <main id="main-content" role="main" tabIndex={-1}>
                    <AnimatePresence mode="wait" initial={false}>
                        <Outlet key={location.pathname} />
                    </AnimatePresence>
                </main>
                <Footer />
            </div>

            {/* AI Chat overlay */}
            <AnimatePresence>
                {chatOpen && <AIChat key="ai-chat" lang={lang} />}
            </AnimatePresence>
        </>
    );
}
