import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Arrow } from '../../components/ui/Arrow';
import styles from './PrivProject.module.css';

const RELEASE = {
    version: '1.0.0-beta.1',
    size: '5.53 MiB',
    minimumAndroid: 'Android 7.0',
    apkUrl: '/downloads/priv/Priv-1.0.0-beta.1.apk',
    sha256: '5C98E82351CAE2EAC991DAF4C6A59CF360DC11CAF120DC9EFE1FF9A16FA1A879',
    certificate: '2513BB55C46DF5A5512D49E25106BC29043EF45127DDE288CF4F9809509F653F',
} as const;

const pageVariants = {
    initial: { opacity: 0, y: 24 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
};

interface ReleaseDatumProps {
    label: string;
    value: string;
    code?: boolean;
}

function ReleaseDatum({ label, value, code = false }: ReleaseDatumProps) {
    return (
        <div className={styles.datum}>
            <dt>{label}</dt>
            <dd>{code ? <code>{value}</code> : value}</dd>
        </div>
    );
}

export default function PrivProject() {
    const { t } = useTranslation();
    const location = useLocation();
    const prefix = location.pathname.startsWith('/en') ? '/en' : '';

    return (
        <motion.article
            className={`container ${styles.page}`}
            variants={pageVariants}
            initial="initial"
            animate="animate"
        >
            <title>{t('priv.meta_title')}</title>
            <meta name="description" content={t('priv.meta_description')} />

            <Link to={`${prefix}/work`} className={styles.backLink} data-cursor="hover">
                <Arrow variant="right" className={styles.backArrow} />
                <span>{t('work.title')}</span>
            </Link>

            <header className={styles.hero}>
                <div className={styles.logoFrame}>
                    <img
                        src="/images/projects/priv-icon.png"
                        alt={t('priv.logo_alt')}
                        width="192"
                        height="192"
                        className={styles.logo}
                    />
                </div>
                <div className={styles.heroCopy}>
                    <div className={styles.eyebrow}>
                        <span className={styles.badge}>Beta</span>
                        <span>Kotlin · Android · Offline</span>
                    </div>
                    <h1 className={styles.title}>Priv</h1>
                    <p className={styles.lead}>{t('priv.lead')}</p>
                    <a
                        href={RELEASE.apkUrl}
                        download
                        className={styles.downloadButton}
                        data-cursor="hover"
                        aria-label={t('priv.download_aria', { version: RELEASE.version })}
                    >
                        <span>{t('priv.download')}</span>
                        <Arrow variant="down" />
                    </a>
                </div>
            </header>

            <hr className="section-rule" />

            <div className={styles.contentGrid}>
                <main className={styles.mainContent}>
                    <section aria-labelledby="features-heading">
                        <h2 id="features-heading" className={styles.sectionTitle}>{t('priv.features_title')}</h2>
                        <ul className={styles.featureList}>
                            <li>{t('priv.feature_encryption')}</li>
                            <li>{t('priv.feature_transfer')}</li>
                            <li>{t('priv.feature_organization')}</li>
                            <li>{t('priv.feature_viewer')}</li>
                            <li>{t('priv.feature_access')}</li>
                        </ul>
                    </section>

                    <section aria-labelledby="install-heading">
                        <h2 id="install-heading" className={styles.sectionTitle}>{t('priv.install_title')}</h2>
                        <ol className={styles.steps}>
                            <li>{t('priv.install_step_1')}</li>
                            <li>{t('priv.install_step_2')}</li>
                            <li>{t('priv.install_step_3')}</li>
                            <li>{t('priv.install_step_4')}</li>
                        </ol>
                    </section>

                    <section className={styles.warning} aria-labelledby="warning-heading">
                        <h2 id="warning-heading" className={styles.warningTitle}>{t('priv.warning_title')}</h2>
                        <p>{t('priv.warning_body')}</p>
                    </section>

                    <section aria-labelledby="privacy-heading">
                        <h2 id="privacy-heading" className={styles.sectionTitle}>{t('priv.privacy_title')}</h2>
                        <p className={styles.paragraph}>{t('priv.privacy_body')}</p>
                    </section>
                </main>

                <aside className={styles.releaseCard} aria-labelledby="release-heading">
                    <h2 id="release-heading" className={styles.releaseTitle}>{t('priv.release_title')}</h2>
                    <dl className={styles.releaseData}>
                        <ReleaseDatum label={t('priv.version')} value={RELEASE.version} code />
                        <ReleaseDatum label={t('priv.size')} value={RELEASE.size} />
                        <ReleaseDatum label={t('priv.requirement')} value={RELEASE.minimumAndroid} />
                        <ReleaseDatum label="SHA-256 APK" value={RELEASE.sha256} code />
                        <ReleaseDatum label={t('priv.certificate')} value={RELEASE.certificate} code />
                    </dl>
                    <a href="/downloads/priv/latest.json" className={styles.metadataLink}>
                        {t('priv.metadata')}
                    </a>
                </aside>
            </div>
        </motion.article>
    );
}
