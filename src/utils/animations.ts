/* ============================================================
   Shared Framer Motion variants — text reveal animations
   ============================================================ */

type Ease = [number, number, number, number];
const EASE_OUT: Ease = [0.16, 1, 0.3, 1];

/** Container: triggers stagger on children — top to bottom, clearly sequential */
export const staggerContainer = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.11,
            delayChildren: 0.15,
        },
    },
    exit: {
        opacity: 0,
        transition: { duration: 0.25 },
    },
};

/** Child: gently rises and fades in — the main reveal */
export const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: EASE_OUT },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
};

/** Child: fades in only (decorative lines, hr, icons) */
export const fadeIn = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { duration: 0.5, ease: EASE_OUT },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
};

/** Child: slides in from left */
export const fadeLeft = {
    hidden: { opacity: 0, x: -24 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: EASE_OUT },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
};
