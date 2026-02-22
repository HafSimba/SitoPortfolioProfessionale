import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import styles from './CustomCursor.module.css';

/**
 * Custom cursor — rendered only on fine-pointer (desktop) devices.
 * Follows the mouse with spring damping for a "lagging" feel.
 * Scales up when hovering interactive elements marked with data-cursor="hover".
 */
export function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHover, setIsHover] = useState(false);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const x = useSpring(rawX, { stiffness: 300, damping: 28, mass: 0.5 });
    const y = useSpring(rawY, { stiffness: 300, damping: 28, mass: 0.5 });

    const rafRef = useRef<number>(0);

    useEffect(() => {
        /* Only activate on devices with a fine pointer (mouse/trackpad) */
        if (!window.matchMedia('(pointer: fine)').matches) return;

        const onMove = (e: MouseEvent) => {
            rawX.set(e.clientX);
            rawY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const onEnter = () => setIsVisible(true);
        const onLeave = () => setIsVisible(false);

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
            cancelAnimationFrame(rafRef.current);
        };
    }, [rawX, rawY, isVisible]);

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
