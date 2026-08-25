import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { SculptureMaterials } from './types';

export function UserBust({ materials }: { materials: SculptureMaterials }) {
    const geometries = useMemo(() => {
        const profile = [
            new THREE.Vector2(0, 0.34), new THREE.Vector2(0.19, 0.34),
            new THREE.Vector2(0.22, 0.2), new THREE.Vector2(0.48, 0.08),
            new THREE.Vector2(0.82, -0.08), new THREE.Vector2(1.02, -0.34),
            new THREE.Vector2(1.08, -0.68), new THREE.Vector2(0.96, -0.98),
            new THREE.Vector2(0, -1.08),
        ];
        const bust = new THREE.LatheGeometry(profile, 64);
        bust.scale(1, 1, 0.52);
        return {
            head: new THREE.SphereGeometry(0.57, 48, 48),
            bust,
            halo: new THREE.TorusGeometry(1.34, 0.025, 10, 72),
        };
    }, []);

    useEffect(() => () => Object.values(geometries).forEach((item) => item.dispose()), [geometries]);

    return (
        <group position={[0, -0.08, 0]}>
            <mesh geometry={geometries.head} material={materials.shell} position={[0, 0.94, 0]} />
            <mesh geometry={geometries.bust} material={materials.shell} position={[0, -0.08, 0]} />
            <mesh geometry={geometries.halo} material={materials.accent} position={[0, 0.08, -0.43]} />
        </group>
    );
}
