import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import styles from './CustomCursor.module.css';

/**
 * Custom cursor — rendered only on fine-pointer (desktop) devices.
 * Tracks the mouse 1:1 with no lag. Scale spring only on hover.
 */
export function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHover, setIsHover] = useState(false);
    const visibleRef = useRef(false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    useEffect(() => {
        /* Only activate on devices with a fine pointer (mouse/trackpad) */
        if (!window.matchMedia('(pointer: fine)').matches) return;

        const onMove = (e: MouseEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            if (!visibleRef.current) {
                visibleRef.current = true;
                setIsVisible(true);
            }
        };

        const onEnter = () => {
            visibleRef.current = true;
            setIsVisible(true);
        };
        const onLeave = () => {
            visibleRef.current = false;
            setIsVisible(false);
        };

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as Element;
            const interactive = target.closest(
                'a, button, [role="button"], [data-cursor="hover"]'
            );
            setIsHover(!!interactive);
        };

        document.addEventListener('mousemove', onMove, { passive: true });
        document.addEventListener('mouseenter', onEnter);
        document.addEventListener('mouseleave', onLeave);
        document.addEventListener('mouseover', onMouseOver, { passive: true });

        return () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseenter', onEnter);
            document.removeEventListener('mouseleave', onLeave);
            document.removeEventListener('mouseover', onMouseOver);
        };
    }, [x, y]);

    if (!isVisible) return null;

    return (
        <motion.div
            className={styles.cursor}
            style={{
                x,
                y,
                translateX: '-50%',
                translateY: '-50%',
            }}
            animate={{
                scale: isHover ? 2.2 : 1,
                opacity: isVisible ? 1 : 0,
                mixBlendMode: isHover ? 'difference' : 'normal',
            }}
            transition={{ scale: { type: 'spring', stiffness: 400, damping: 25 } }}
            aria-hidden="true"
        />
    );
}
