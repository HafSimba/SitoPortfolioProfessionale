import { lazy, Suspense, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { CustomCursor } from '../components/cursor/CustomCursor';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { useChat } from '../features/chat/chat-context';
import { useTheme } from '../features/theme/theme-context';
import { useLenis } from '../hooks/useLenis';
import { getLocale } from '../utils/locale';
import { getShapeKey, type ShapeKey } from '../utils/shapeKey';

const WebGLBackground = lazy(() =>
    import('../components/canvas/WebGLBackground').then((module) => ({
        default: module.WebGLBackground,
    })),
);
const AIChat = lazy(() =>
    import('../features/chat/AIChat').then((module) => ({ default: module.AIChat })),
);

export function AppShell() {
    const location = useLocation();
    const { i18n } = useTranslation();
    const { chatOpen, pulsingRef } = useChat();
    const { theme } = useTheme();
    const themeRef = useRef(theme);
    const shapeRef = useRef<ShapeKey>(getShapeKey(location.pathname));
    const locale = getLocale(location.pathname);

    useLenis();

    useEffect(() => {
        themeRef.current = theme;
    }, [theme]);

    useEffect(() => {
        shapeRef.current = getShapeKey(location.pathname);
    }, [location.pathname]);

    useEffect(() => {
        if (i18n.language !== locale) void i18n.changeLanguage(locale);
    }, [i18n, locale]);

    return (
        <>
            <p className="sr-only" aria-live="polite">
                Portfolio di Gianluca Giaffreda — Gian
            </p>
            <Suspense fallback={null}>
                <WebGLBackground pulsingRef={pulsingRef} themeRef={themeRef} shapeRef={shapeRef} />
            </Suspense>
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
            <AnimatePresence>
                {chatOpen ? (
                    <Suspense fallback={null}>
                        <AIChat key="ai-chat" lang={locale} />
                    </Suspense>
                ) : null}
            </AnimatePresence>
        </>
    );
}
