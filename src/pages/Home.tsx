import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Arrow } from '../components/ui/Arrow';
import styles from './Home.module.css';

/* Stagger animation variants */
const container = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function Home() {
    const { t } = useTranslation();
    const location = useLocation();
    const prefix = location.pathname.startsWith('/en') ? '/en' : '';

    return (
        <motion.section
            className={`container ${styles.hero}`}
            variants={container}
            initial="hidden"
            animate="show"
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
        </motion.section>
    );
}
