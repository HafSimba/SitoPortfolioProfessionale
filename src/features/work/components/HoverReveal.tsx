import { useState } from 'react';
import { motion, type MotionValue } from 'framer-motion';
import type { Project } from '../types';
import styles from './HoverReveal.module.css';

interface HoverRevealProps {
    project: Project;
    x: MotionValue<number>;
    y: MotionValue<number>;
}

/** Builds a Microlink screenshot URL for any public page URL. */
function screenshotSrc(pageUrl: string): string {
    const encoded = encodeURIComponent(pageUrl);
    return `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url`;
}

/**
 * Floating project preview that follows the cursor.
 * Shows a live Microlink screenshot for external projects and the local cover
 * for internal case studies.
 * Falls back to a styled card during loading or on error.
 */
export function HoverReveal({ project, x, y }: HoverRevealProps) {
    const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

    const src = project.url ? screenshotSrc(project.url) : project.coverImage;

    return (
        <motion.div
            className={styles.reveal}
            style={{ left: x, top: y }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, rotate: 4 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            aria-hidden="true"
        >
            {/* Loading shimmer */}
            {status === 'loading' && src && (
                <div className={styles.shimmer} />
            )}

            {/* Screenshot via Microlink */}
            {src && (
                <img
                    src={src}
                    alt=""
                    className={styles.image}
                    style={{ display: status === 'loaded' ? 'block' : 'none' }}
                    onLoad={() => setStatus('loaded')}
                    onError={() => setStatus('error')}
                />
            )}

            {/* Fallback card: no URL or screenshot failed */}
            {(!src || status === 'error') && (
                <div className={styles.fallback}>
                    <span className={styles.fallbackYear}>{project.year}</span>
                    <span className={styles.fallbackTitle}>{project.title}</span>
                    <span className={styles.fallbackDiscipline}>{project.discipline}</span>
                </div>
            )}

            {/* Meta overlay — only when screenshot is visible */}
            {status === 'loaded' && (
                <div className={styles.meta}>
                    <span className={styles.metaTitle}>{project.title}</span>
                    <span className={styles.metaDiscipline}>{project.discipline}</span>
                </div>
            )}
        </motion.div>
    );
}
