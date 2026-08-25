import { useEffect, useState, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import type { ShapeKey } from '../../utils/shapeKey';
import { SectionSculptures } from './SectionSculptures';
import styles from './WebGLBackground.module.css';

interface WebGLBackgroundProps {
    pulsingRef?: MutableRefObject<boolean>;
    themeRef?: MutableRefObject<string>;
    shapeRef?: MutableRefObject<ShapeKey>;
}

function useReducedMotion() {
    const [reducedMotion, setReducedMotion] = useState(() => (
        typeof window !== 'undefined'
            ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
            : false
    ));

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handleChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
        query.addEventListener('change', handleChange);
        return () => query.removeEventListener('change', handleChange);
    }, []);

    return reducedMotion;
}

export function WebGLBackground({ pulsingRef, themeRef, shapeRef }: WebGLBackgroundProps) {
    const reducedMotion = useReducedMotion();
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

    return (
        <div className={styles.canvasWrapper} aria-hidden="true">
            <Canvas
                dpr={[1, isMobile ? 1.25 : 1.5]}
                camera={{
                    position: [0, 0, isMobile ? 7 : 4.6],
                    fov: isMobile ? 50 : 52,
                }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance',
                }}
            >
                <ambientLight intensity={0.58} />
                <directionalLight position={[4, 5, 5]} intensity={2} color="#ffffff" />
                <directionalLight position={[-4, 1, 3]} intensity={0.72} color="#6680ff" />
                <pointLight position={[0, 2, -3]} intensity={1.1} color="#3155ff" />
                <SectionSculptures
                    pulsingRef={pulsingRef}
                    themeRef={themeRef}
                    shapeRef={shapeRef}
                    reducedMotion={reducedMotion}
                />
            </Canvas>
        </div>
    );
}
