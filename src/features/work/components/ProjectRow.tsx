import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Arrow } from '../../../components/ui/Arrow';
import { getLocale, localizePath } from '../../../utils/locale';
import type { Project } from '../types';
import styles from './ProjectRow.module.css';

const arrowVariants = {
    hover: { x: 4 },
    initial: { x: 0 },
};

interface ProjectRowProps {
    project: Project;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

export function ProjectRow({ project, onMouseEnter, onMouseLeave }: ProjectRowProps) {
    const location = useLocation();
    const locale = getLocale(location.pathname);

    const inner = (
        <>
            {/* Arrow indicator */}
            <motion.span
                className={styles.arrow}
                variants={arrowVariants}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            >
                <Arrow variant={project.url && !project.detailPath ? 'up-right' : 'right'} />
            </motion.span>

            {/* Project title */}
            <span className={styles.title}>{project.title}</span>

            {/* Discipline / category */}
            <span className={styles.discipline}>{project.discipline}</span>

            {/* Year */}
            <span className={styles.year}>{project.year}</span>
        </>
    );

    return (
        <motion.div
            className={styles.row}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            initial={false}
            whileHover="hover"
            data-cursor="hover"
        >
            {project.url && !project.detailPath ? (
                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                    aria-label={`${project.title} — opens in new tab`}
                >
                    {inner}
                </a>
            ) : (
                <Link
                    to={localizePath(project.detailPath ?? `/work/${project.id}`, locale)}
                    className={styles.link}
                    aria-label={`View project: ${project.title}`}
                >
                    {inner}
                </Link>
            )}

            <hr className={styles.divider} aria-hidden="true" />
        </motion.div>
    );
}
