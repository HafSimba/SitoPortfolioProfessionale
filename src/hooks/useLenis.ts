import { useEffect } from 'react';
import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

/**
 * Initialises Lenis smooth scroll globally.
 * Runs at the App root — call only once.
 */
export function useLenis(): void {
    useEffect(() => {
        lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            smoothWheel: true,
        });

        let rafId: number;

        function raf(time: number) {
            lenisInstance?.raf(time);
            rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            lenisInstance?.destroy();
            lenisInstance = null;
        };
    }, []);
}

/** Exposes the Lenis instance for imperative scroll control (e.g. from Three.js tick). */
export function getLenis(): Lenis | null {
    return lenisInstance;
}
