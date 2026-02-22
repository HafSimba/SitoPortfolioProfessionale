import { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeContext } from './AppLayout';
import styles from './Header.module.css';

const NAV_ITEMS = [
    { index: '01', key: 'nav.home', path: '/' },
    { index: '02', key: 'nav.work', path: '/work' },
    { index: '03', key: 'nav.about', path: '/about' },
    { index: '04', key: 'nav.contact', path: '/contact' },
] as const;

export function Header() {
    const { t, i18n } = useTranslation();
    const { theme, toggleTheme } = useThemeContext();
    const location = useLocation();
    const navigate = useNavigate();

    const isEn = location.pathname.startsWith('/en');
    const prefix = isEn ? '/en' : '';
    const [menuOpen, setMenuOpen] = useState(false);

    // Close menu on route change
    useEffect(() => { setMenuOpen(false); }, [location.pathname]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    function switchLanguage() {
        const newLang = i18n.language === 'it' ? 'en' : 'it';
        // Strip /en prefix to get the base path segment (e.g. /en/work → /work)
        const strippedPath = location.pathname.replace(/^\/en/, '') || '/';
        const newPath = newLang === 'en' ? `/en${strippedPath}` : strippedPath;
        // Navigate via React Router so the route tree re-evaluates
        i18n.changeLanguage(newLang);
        navigate(newPath, { replace: true });
    }

    const navItems = NAV_ITEMS.map(({ index, key, path }) => (
        <li key={path} className={styles.navItem}>
            <NavLink
                to={`${prefix}${path}`}
                className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                }
                end={path === '/'}
            >
                <span className={styles.navIndex} aria-hidden="true">
                    {index}
                </span>
                {t(key)}
            </NavLink>
        </li>
    ));

    return (
        <header className={styles.header} role="banner">
            <div className={`container ${styles.inner}`}>
                {/* Brand / logo — typographic, not image */}
                <NavLink
                    to={`${prefix}/`}
                    className={styles.brand}
                    aria-label="Gian — vai alla homepage"
                >
                    <span className={styles.brandPrefix}>#####&nbsp;</span>
                    {t('header.brand')}
                </NavLink>

                {/* Desktop navigation */}
                <nav aria-label="Primary navigation" className={styles.desktopNav}>
                    <ol className={styles.navList}>{navItems}</ol>
                </nav>

                {/* Controls */}
                <div className={styles.controls}>
                    {/* Language switcher */}
                    <button
                        className={styles.langBtn}
                        onClick={switchLanguage}
                        aria-label={
                            i18n.language === 'it'
                                ? t('accessibility.lang_en')
                                : t('accessibility.lang_it')
                        }
                    >
                        {i18n.language === 'it' ? 'EN' : 'IT'}
                    </button>

                    {/* Theme toggle */}
                    <button
                        className={styles.themeBtn}
                        onClick={toggleTheme}
                        aria-label={
                            theme === 'light'
                                ? t('accessibility.theme_toggle_dark')
                                : t('accessibility.theme_toggle_light')
                        }
                    >
                        {theme === 'light' ? '◑' : '●'}
                    </button>

                    {/* Hamburger — mobile only */}
                    <button
                        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
                        onClick={() => setMenuOpen((o) => !o)}
                        aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
                        aria-expanded={menuOpen}
                    >
                        <span /><span /><span />
                    </button>
                </div>
            </div>

            {/* Mobile drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className={styles.drawer}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    >
                        <nav aria-label="Mobile navigation">
                            <ol className={styles.drawerList}>{navItems}</ol>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
