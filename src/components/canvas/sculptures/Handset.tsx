import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { SculptureMaterials } from './types';

export function Handset({ materials }: { materials: SculptureMaterials }) {
    const geometries = useMemo(() => {
        const shape = new THREE.Shape();
        shape.moveTo(-0.7, -1.34);
        shape.bezierCurveTo(-0.78, -1.12, -0.68, -0.92, -0.48, -0.84);
        shape.lineTo(-0.16, -0.7);
        shape.bezierCurveTo(0.04, -0.36, 0.18, 0.1, 0.2, 0.64);
        shape.lineTo(0.12, 0.88);
        shape.lineTo(-0.02, 1.02);
        shape.bezierCurveTo(-0.1, 1.24, 0.04, 1.44, 0.28, 1.5);
        shape.lineTo(0.76, 1.48);
        shape.bezierCurveTo(1, 1.42, 1.08, 1.18, 0.94, 0.98);
        shape.lineTo(0.68, 0.74);
        shape.lineTo(0.52, 0.66);
        shape.bezierCurveTo(0.5, 0.16, 0.34, -0.3, 0.08, -0.7);
        shape.lineTo(-0.08, -0.9);
        shape.lineTo(0.02, -1.12);
        shape.bezierCurveTo(0.12, -1.34, -0.04, -1.54, -0.28, -1.58);
        shape.lineTo(-0.54, -1.52);
        shape.bezierCurveTo(-0.68, -1.48, -0.74, -1.42, -0.7, -1.34);
        const body = new THREE.ExtrudeGeometry(shape, {
            depth: 0.46, bevelEnabled: true, bevelSegments: 6,
            bevelSize: 0.075, bevelThickness: 0.075, curveSegments: 32, steps: 1,
        });
        body.translate(0, 0, -0.23);
        body.computeVertexNormals();
        return { body, earpiece: new RoundedBoxGeometry(0.82, 0.6, 0.78, 8, 0.2) };
    }, []);

    useEffect(() => () => Object.values(geometries).forEach((item) => item.dispose()), [geometries]);

    return (
        <group rotation={[0.1, -0.22, -0.62]}>
            <mesh geometry={geometries.body} material={materials.shell} />
            <mesh geometry={geometries.earpiece} material={materials.shell} position={[0.5, 1.2, 0]} rotation={[0, 0, -0.06]} />
            <mesh geometry={geometries.earpiece} material={materials.shell} position={[-0.34, -1.27, 0]} rotation={[0, 0, -0.18]} />
        </group>
    );
}
