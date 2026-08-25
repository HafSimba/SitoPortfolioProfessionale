import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ProjectList } from '../features/work/components/ProjectList';
import { staggerContainer, fadeUp, fadeIn } from '../utils/animations';
import styles from './Work.module.css';

export default function Work() {
    const { t } = useTranslation();

    return (
        <motion.div
            className={`container ${styles.page}`}
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit="exit"
            key="work"
        >
            {/* README-style section heading */}
            <motion.header className={styles.heading} variants={fadeUp}>
                <span className={styles.headingPrefix} aria-hidden="true">## </span>
                <h1>{t('work.title')}</h1>
            </motion.header>

            <motion.hr className="section-rule" variants={fadeIn} />

            <motion.div variants={fadeUp}>
                <ProjectList />
            </motion.div>
        </motion.div>
    );
}
