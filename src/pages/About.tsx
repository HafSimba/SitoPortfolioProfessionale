import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MdLocationOn } from 'react-icons/md';
import { Arrow } from '../components/ui/Arrow';
import { staggerContainer, fadeUp, fadeIn, fadeLeft } from '../utils/animations';
import gianImage from '../assets/Gian.png';
import styles from './About.module.css';

export default function About() {
    const { t } = useTranslation();

    return (
        <motion.div
            className={`container ${styles.page}`}
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit="exit"
            key="about"
        >
            {/* README-style section heading */}
            <motion.header className={styles.heading} variants={fadeUp}>
                <span className={styles.headingPrefix} aria-hidden="true">## </span>
                <h1>{t('about.title')}</h1>
            </motion.header>

            <motion.hr className="section-rule" variants={fadeIn} />

            <div className={styles.grid}>
                {/* Bio column */}
                <div className={styles.bioCol}>
                    {/* Three-role declaration */}
                    <motion.ul className={styles.roles} aria-label="Professional roles" variants={staggerContainer}>
                        {(['role_1', 'role_2', 'role_3'] as const).map((key) => (
                            <motion.li key={key} className={styles.role} variants={fadeLeft}>
                                <Arrow variant="right" className={styles.roleArrow} />
                                {t(`about.${key}`)}
                            </motion.li>
                        ))}
                    </motion.ul>

                    {/* Location */}
                    <motion.p className={styles.location} variants={fadeUp}>
                        <MdLocationOn aria-hidden="true" className={styles.locationIcon} />
                        {t('about.location')}
                    </motion.p>

                    <motion.hr className="section-rule" variants={fadeIn} />

                    {/* Biography text */}
                    <motion.p className={styles.bio} variants={fadeUp}>{t('about.bio')}</motion.p>

                    {/* CV download */}
                    <motion.a
                        href="/CV-Gianluca-Giaffreda.pdf"
                        download="CV-Gianluca-Giaffreda.pdf"
                        className={styles.cvLink}
                        aria-label={t('about.cv_aria')}
                        data-cursor="hover"
                        variants={fadeUp}
                    >
                        <Arrow variant="down" />
                        {t('about.cv_link')}
                    </motion.a>
                </div>

                {/* Portrait column */}
                <motion.div className={styles.portraitCol} variants={fadeUp}>
                    <div className={styles.portraitFrame}>
                        <img
                            src={gianImage}
                            alt="Portrait of Gianluca Giaffreda"
                            className={styles.portrait}
                            loading="lazy"
                            onError={(e) => {
                                (e.currentTarget as HTMLImageElement).style.display = 'none';
                            }}
                        />
                        {/* Fallback placeholder when image is not present */}
                        <div className={styles.portraitPlaceholder} aria-hidden="true">
                            <span className={styles.placeholderGlyph}>◐</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
