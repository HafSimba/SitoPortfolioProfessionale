import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Arrow } from '../components/ui/Arrow';
import { useChat } from '../features/chat/chat-context';
import styles from './Home.module.css';

/* Stagger animation variants */
const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
    /** "fly into screen" — elements zoom toward viewer and blur out */
    fly: {
        scale: 1.55,
        opacity: 0,
        filter: 'blur(18px)',
        transition: {
            duration: 0.55,
            ease: [0.4, 0, 0.8, 1] as [number, number, number, number],
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
    fly: { opacity: 0, y: -30, transition: { duration: 0.4, ease: [0.4, 0, 1, 1] as [number, number, number, number] } },
};

export default function Home() {
    const { t } = useTranslation();
    const location = useLocation();
    const prefix = location.pathname.startsWith('/en') ? '/en' : '';
    const { chatOpen, openChat } = useChat();

    return (
        <motion.section
            className={`container ${styles.hero}`}
            variants={container}
            initial="hidden"
            animate={chatOpen ? 'fly' : 'show'}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            key="home"
            style={{ transformOrigin: 'center center' }}
        >
            {/* Tagline */}
            <motion.p className={styles.tagline} variants={item} aria-hidden="true">
                <span className={styles.taglinePrefix}># </span>
                {t('home.tagline')}
            </motion.p>

            {/* Main greeting */}
            <motion.h1 className={styles.greeting} variants={item}>
                {t('home.greeting')}
            </motion.h1>

            <motion.p className={styles.alias} variants={item}>
                {t('home.alias')}
            </motion.p>

            {/* Professional roles */}
            <motion.p className={styles.roles} variants={item} aria-label="Professional roles">
                {t('home.roles')}
            </motion.p>

            {/* Call-to-action links */}
            <motion.div className={styles.ctas} variants={item}>
                <Link
                    to={`${prefix}/work`}
                    className={`${styles.cta} ${styles.ctaPrimary}`}
                    data-cursor="hover"
                >
                    {t('home.cta_work')}
                    <Arrow variant="right" className={styles.ctaArrow} />
                </Link>

                <Link
                    to={`${prefix}/about`}
                    className={`${styles.cta} ${styles.ctaSecondary}`}
                    data-cursor="hover"
                >
                    {t('home.cta_about')}
                    <Arrow variant="right" className={styles.ctaArrow} />
                </Link>
            </motion.div>

            {/* AI chat trigger */}
            <motion.div variants={item}>
                <button
                    className={`${styles.cta} ${styles.ctaAI}`}
                    onClick={openChat}
                    data-cursor="hover"
                    aria-label={t('home.cta_ai')}
                >
                    <span className={styles.aiDot} aria-hidden="true" />
                    {t('home.cta_ai')}
                </button>
            </motion.div>
        </motion.section>
    );
}
