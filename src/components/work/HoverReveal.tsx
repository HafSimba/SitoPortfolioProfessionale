import { motion } from 'framer-motion';
import type { Project } from '../../types';
import styles from './HoverReveal.module.css';

interface HoverRevealProps {
    project: Project;
    mousePos: { x: number; y: number };
}

/**
 * Floating project cover image that follows the cursor.
 * Rendered inside an AnimatePresence — handles enter/exit animations.
 */
export function HoverReveal({ project, mousePos }: HoverRevealProps) {
    return (
        <motion.div
            className={styles.reveal}
            style={{
                left: mousePos.x,
                top: mousePos.y,
            }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, rotate: 4 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            aria-hidden="true"
        >
            <img
                src={project.coverImage}
                alt=""  /* decorative — aria-hidden on parent */
                className={styles.image}
                loading="lazy"
                onError={(e) => {
                    /* Hide broken image placeholder gracefully */
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
            />
            <div className={styles.meta}>
                <span className={styles.metaTitle}>{project.title}</span>
                <span className={styles.metaDiscipline}>{project.discipline}</span>
            </div>
        </motion.div>
    );
}
