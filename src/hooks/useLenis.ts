import { useEffect } from 'react';

export function useLenis() {
    useEffect(() => {
        let disposed = false;
        let frame = 0;
        let destroy = () => {};

        void import('lenis').then(({ default: Lenis }) => {
            if (disposed) return;
            const lenis = new Lenis({
                duration: 1.2,
                easing: (time) => Math.min(1, 1.001 - 2 ** (-10 * time)),
                orientation: 'vertical',
                smoothWheel: true,
            });
            const tick = (time: number) => {
                lenis.raf(time);
                frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
            destroy = () => lenis.destroy();
        });

        return () => {
            disposed = true;
            cancelAnimationFrame(frame);
            destroy();
        };
    }, []);
}
