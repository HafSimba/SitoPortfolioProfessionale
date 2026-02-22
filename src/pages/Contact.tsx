import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { MdEmail, MdPhone } from 'react-icons/md';
import { staggerContainer, fadeUp, fadeIn, fadeLeft } from '../utils/animations';
import styles from './Contact.module.css';

const SOCIALS = [
    {
        key: 'instagram',
        href: 'https://www.instagram.com/haf_simba?igsh=cWtmaGdiYjExYXBs',
        Icon: FaInstagram,
    },
    {
        key: 'linkedin',
        href: 'https://www.linkedin.com/in/gianluca-giaffreda-259056353?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        Icon: FaLinkedin,
    },
    {
        key: 'github',
        href: 'https://github.com/HafSimba',
        Icon: FaGithub,
    },
];

export default function Contact() {
    const { t } = useTranslation();

    return (
        <motion.div
            className={`container ${styles.page}`}
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit="exit"
            key="contact"
        >
            {/* Tagline */}
            <motion.p className={styles.tagline} variants={fadeUp}>{t('contact.tagline')}</motion.p>

            {/* Direct contacts */}
            <motion.div className={styles.directList} variants={staggerContainer}>
                <motion.a
                    href={`mailto:${t('contact.email')}`}
                    className={styles.directLink}
                    data-cursor="hover"
                    aria-label={`Invia una email a ${t('contact.email')}`}
                    variants={fadeLeft}
                >
                    <MdEmail className={styles.directIcon} aria-hidden="true" />
                    <span>{t('contact.email')}</span>
                </motion.a>
                <motion.a
                    href={`tel:+39${t('contact.phone').replace(/\s/g, '')}`}
                    className={styles.directLink}
                    data-cursor="hover"
                    aria-label={`Chiama ${t('contact.phone')}`}
                    variants={fadeLeft}
                >
                    <MdPhone className={styles.directIcon} aria-hidden="true" />
                    <span>{t('contact.phone')}</span>
                </motion.a>
            </motion.div>

            <motion.hr className="section-rule" variants={fadeIn} />

            {/* Socials */}
            <motion.section className={styles.socials} aria-labelledby="socials-heading" variants={staggerContainer}>
                <motion.h2 id="socials-heading" className={styles.socialsTitle} variants={fadeUp}>
                    {t('contact.socials_title')}
                </motion.h2>

                <ul className={styles.socialList}>
                    {SOCIALS.map(({ key, href, Icon }) => (
                        <motion.li key={key} variants={fadeLeft}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label={t(`contact.${key}_aria`)}
                                data-cursor="hover"
                            >
                                <Icon className={styles.socialIcon} aria-hidden="true" />
                                {t(`contact.${key}`)}
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </motion.section>
        </motion.div>
    );
}
