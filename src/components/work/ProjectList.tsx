import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence } from 'framer-motion';
import { projects } from '../../data/projects';
import { ProjectRow } from './ProjectRow';
import { HoverReveal } from './HoverReveal';
import type { Project } from '../../types';
import styles from './ProjectList.module.css';

export function ProjectList() {
    const { t } = useTranslation();
    const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };

    return (
        <section
            className={styles.section}
            onMouseMove={handleMouseMove}
            aria-label={t('work.title')}
        >
            {/* Section header */}
            <header className={styles.header}>
                <div className={styles.countBlock}>
                    <span className={styles.count} aria-label={`${projects.length} ${t('work.count_label')}`}>
                        {String(projects.length).padStart(2, '0')}
                    </span>
                    <span className={styles.countLabel}>{t('work.count_label')}</span>
                </div>
            </header>

            <hr className="section-rule" />

            {/* Project list */}
            <ol className={styles.list} aria-label="Project list">
                {projects.map((project) => (
                    <li key={project.id}>
                        <ProjectRow
                            project={project}
                            onMouseEnter={() => setHoveredProject(project)}
                            onMouseLeave={() => setHoveredProject(null)}
                        />
                    </li>
                ))}
            </ol>

            {/* Floating cover image — follows mouse */}
            <AnimatePresence>
                {hoveredProject && (
                    <HoverReveal
                        key={hoveredProject.id}
                        project={hoveredProject}
                        mousePos={mousePos}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
