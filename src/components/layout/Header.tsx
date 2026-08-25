import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../features/theme/theme-context';
import { getLocale, localizePath, type Locale } from '../../utils/locale';
import styles from './Header.module.css';

const NAV_ITEMS = [
    { index: '01', key: 'nav.home', path: '/' },
    { index: '02', key: 'nav.work', path: '/work' },
    { index: '03', key: 'nav.about', path: '/about' },
    { index: '04', key: 'nav.contact', path: '/contact' },
] as const;

interface NavigationProps {
    locale: Locale;
    className: string;
    onNavigate?: () => void;
}

function Navigation({ locale, className, onNavigate }: NavigationProps) {
    const { t } = useTranslation();
    return (
        <ol className={className}>
            {NAV_ITEMS.map(({ index, key, path }) => (
                <li key={path} className={styles.navItem}>
                    <NavLink
                        to={localizePath(path, locale)}
                        className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
                        end={path === '/'}
                        onClick={onNavigate}
                    >
                        <span className={styles.navIndex} aria-hidden="true">{index}</span>
                        {t(key)}
                    </NavLink>
                </li>
            ))}
        </ol>
    );
}

export function Header() {
    const { t, i18n } = useTranslation();
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();
    const navigate = useNavigate();
    const locale = getLocale(location.pathname);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    function switchLanguage() {
        const nextLocale = locale === 'it' ? 'en' : 'it';
        setMenuOpen(false);
        void i18n.changeLanguage(nextLocale);
        navigate(localizePath(location.pathname, nextLocale), { replace: true });
    }

    return (
        <header className={styles.header} role="banner">
            <div className={`container ${styles.inner}`}>
                <NavLink
                    to={localizePath('/', locale)}
                    className={styles.brand}
                    aria-label="Gian — vai alla homepage"
                    onClick={() => setMenuOpen(false)}
                >
                    <span className={styles.brandPrefix}>#####&nbsp;</span>
                    {t('header.brand')}
                </NavLink>
                <nav aria-label="Primary navigation" className={styles.desktopNav}>
                    <Navigation locale={locale} className={styles.navList} />
                </nav>
                <div className={styles.controls}>
                    <button className={styles.langBtn} onClick={switchLanguage} aria-label={
                        locale === 'it' ? t('accessibility.lang_en') : t('accessibility.lang_it')
                    }>
                        {locale === 'it' ? 'EN' : 'IT'}
                    </button>
                    <button className={styles.themeBtn} onClick={toggleTheme} aria-label={
                        theme === 'light'
                            ? t('accessibility.theme_toggle_dark')
                            : t('accessibility.theme_toggle_light')
                    }>
                        {theme === 'light' ? '◑' : '●'}
                    </button>
                    <button
                        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
                        aria-expanded={menuOpen}
                    >
                        <span /><span /><span />
                    </button>
                </div>
            </div>
            <AnimatePresence>
                {menuOpen ? (
                    <motion.div
                        className={styles.drawer}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <nav aria-label="Mobile navigation">
                            <Navigation locale={locale} className={styles.drawerList} onNavigate={() => setMenuOpen(false)} />
                        </nav>
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </header>
    );
}
