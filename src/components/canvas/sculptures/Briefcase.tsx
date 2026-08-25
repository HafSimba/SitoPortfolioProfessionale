import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { SculptureMaterials } from './types';

export function Briefcase({ materials }: { materials: SculptureMaterials }) {
    const geometries = useMemo(() => {
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.58, 0.82, 0),
            new THREE.Vector3(-0.5, 1.25, 0),
            new THREE.Vector3(0, 1.42, 0),
            new THREE.Vector3(0.5, 1.25, 0),
            new THREE.Vector3(0.58, 0.82, 0),
        ]);
        return {
            body: new RoundedBoxGeometry(3.05, 1.72, 0.78, 6, 0.17),
            handle: new THREE.TubeGeometry(curve, 48, 0.105, 12, false),
            mount: new RoundedBoxGeometry(0.28, 0.3, 0.16, 4, 0.06),
            seam: new RoundedBoxGeometry(2.88, 0.055, 0.82, 3, 0.025),
            latch: new RoundedBoxGeometry(0.22, 0.3, 0.1, 4, 0.045),
        };
    }, []);

    useEffect(() => () => Object.values(geometries).forEach((item) => item.dispose()), [geometries]);

    return (
        <group rotation={[0.03, -0.12, 0]}>
            <mesh geometry={geometries.body} material={materials.shell} position={[0, -0.12, 0]} />
            <mesh geometry={geometries.handle} material={materials.detail} position={[0, 0, 0.01]} />
            <mesh geometry={geometries.mount} material={materials.detail} position={[-0.58, 0.78, 0]} />
            <mesh geometry={geometries.mount} material={materials.detail} position={[0.58, 0.78, 0]} />
            <mesh geometry={geometries.seam} material={materials.detail} position={[0, 0.04, 0]} />
            <mesh geometry={geometries.latch} material={materials.accent} position={[-0.75, 0.08, 0.43]} />
            <mesh geometry={geometries.latch} material={materials.accent} position={[0.75, 0.08, 0.43]} />
        </group>
    );
}
