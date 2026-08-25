import { useParams, Link, useLocation, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { getProjectById } from '../../features/work/projects';
import { Arrow } from '../../components/ui/Arrow';
import styles from './WorkDetail.module.css';

const pageVariants = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
};

export default function WorkDetail() {
    const { id } = useParams<{ id: string }>();
    const { t } = useTranslation();
    const location = useLocation();
    const prefix = location.pathname.startsWith('/en') ? '/en' : '';

    const project = id ? getProjectById(id) : undefined;

    if (!project) {
        return <Navigate to={`${prefix}/work`} replace />;
    }

    const hasCredits = project.credits.length > 0;

    return (
        <motion.article
            className={`container ${styles.page}`}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            key={`work-detail-${project.id}`}
            // Projects with dark theme intent get a visual distinction
            data-dark-project={project.darkTheme ? 'true' : undefined}
        >
            {/* Back navigation */}
            <Link to={`${prefix}/work`} className={styles.backLink} data-cursor="hover">
                <Arrow variant="right" className={styles.backArrow} />
                <span>{t('work.title')}</span>
            </Link>

            {/* Hero */}
            <header className={styles.header}>
                <div className={styles.meta}>
                    <span className={styles.order}>
                        {String(project.order).padStart(2, '0')}
                    </span>
                    <span className={styles.discipline}>{project.discipline}</span>
                    <span className={styles.year}>{project.year}</span>
                </div>

                <h1 className={styles.title}>{project.title}</h1>
            </header>

            {/* Cover image */}
            <div className={styles.coverWrapper}>
                <img
                    src={project.coverImage}
                    alt={`Cover image for the project "${project.title}"`}
                    className={styles.cover}
                    loading="eager"
                    onError={(e) => {
                        (e.currentTarget as HTMLImageElement).parentElement!.classList.add(
                            styles.coverFallback
                        );
                        (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                />
            </div>

            <hr className="section-rule" />

            {/* Description */}
            <div className={styles.body}>
                <p className={styles.description}>{project.description}</p>

                {/* Credits */}
                {hasCredits && (
                    <aside className={styles.credits} aria-labelledby="credits-heading">
                        <h2 id="credits-heading" className={styles.creditsTitle}>
                            Credits
                        </h2>
                        <ul className={styles.creditList}>
                            {project.credits.map((credit) => (
                                <li key={credit.name} className={styles.creditItem}>
                                    <span className={styles.creditName}>{credit.name}</span>
                                    <span className={styles.creditRole}>{credit.role}</span>
                                </li>
                            ))}
                        </ul>
                    </aside>
                )}

                {/* Behance stats — rendered only when available */}
                {project.stats && (
                    <div className={styles.stats} aria-label="Behance statistics">
                        <div className={styles.stat}>
                            <span className={styles.statValue}>
                                {project.stats.likes.toLocaleString()}
                            </span>
                            <span className={styles.statLabel}>likes</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>
                                {project.stats.views.toLocaleString()}
                            </span>
                            <span className={styles.statLabel}>views</span>
                        </div>
                    </div>
                )}
            </div>
        </motion.article>
    );
}
