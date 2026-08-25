import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { createNoise3D } from 'simplex-noise';
import * as THREE from 'three';
import type { SculptureMaterials } from './types';

interface OrganicCoreProps {
    materials: SculptureMaterials;
    pulsingRef?: MutableRefObject<boolean>;
    active: boolean;
    reducedMotion: boolean;
}

export function OrganicCore({ materials, pulsingRef, active, reducedMotion }: OrganicCoreProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const noise3D = useMemo(() => createNoise3D(), []);
    const geometry = useMemo(() => new THREE.SphereGeometry(1.55, 64, 48), []);
    const original = useMemo(() => new Float32Array(geometry.attributes.position.array), [geometry]);

    useEffect(() => () => geometry.dispose(), [geometry]);

    /* eslint-disable react-hooks/immutability -- Three.js buffer attributes are imperative GPU resources. */
    useFrame(({ clock }) => {
        if (!meshRef.current || !active || reducedMotion || document.hidden) return;
        const time = clock.getElapsedTime();
        const positions = geometry.attributes.position.array as Float32Array;
        const pulse = pulsingRef?.current ? 1 + Math.sin(time * 5.5) * 0.035 : 1;
        for (let index = 0; index < positions.length; index += 3) {
            const x = original[index];
            const y = original[index + 1];
            const z = original[index + 2];
            const noise = noise3D(x * 0.55 + time * 0.08, y * 0.55 + time * 0.06, z * 0.55);
            const scale = pulse * (1 + noise * 0.05);
            positions[index] = x * scale;
            positions[index + 1] = y * scale;
            positions[index + 2] = z * scale;
        }
        geometry.attributes.position.needsUpdate = true;
        geometry.computeVertexNormals();
        meshRef.current.rotation.y = time * 0.055;
        meshRef.current.rotation.x = Math.sin(time * 0.12) * 0.08;
    });
    /* eslint-enable react-hooks/immutability */

    return <mesh ref={meshRef} geometry={geometry} material={materials.shell} />;
}
