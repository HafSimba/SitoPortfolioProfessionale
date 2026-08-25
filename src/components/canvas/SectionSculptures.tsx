import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createNoise3D } from 'simplex-noise';
import type { ShapeKey } from '../../utils/shapeKey';

interface SectionSculpturesProps {
    pulsingRef?: MutableRefObject<boolean>;
    themeRef?: MutableRefObject<string>;
    shapeRef?: MutableRefObject<ShapeKey>;
    reducedMotion: boolean;
}

interface SculptureMaterials {
    shell: THREE.MeshPhysicalMaterial;
    accent: THREE.MeshPhysicalMaterial;
    detail: THREE.MeshPhysicalMaterial;
}

function Briefcase({ materials }: { materials: SculptureMaterials }) {
    const geometries = useMemo(() => {
        const handleCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.58, 0.82, 0),
            new THREE.Vector3(-0.5, 1.25, 0),
            new THREE.Vector3(0, 1.42, 0),
            new THREE.Vector3(0.5, 1.25, 0),
            new THREE.Vector3(0.58, 0.82, 0),
        ]);

        return {
            body: new RoundedBoxGeometry(3.05, 1.72, 0.78, 6, 0.17),
            handle: new THREE.TubeGeometry(handleCurve, 48, 0.105, 12, false),
            mount: new RoundedBoxGeometry(0.28, 0.3, 0.16, 4, 0.06),
            seam: new RoundedBoxGeometry(2.88, 0.055, 0.82, 3, 0.025),
            latch: new RoundedBoxGeometry(0.22, 0.3, 0.1, 4, 0.045),
        };
    }, []);

    useEffect(() => () => Object.values(geometries).forEach((geometry) => geometry.dispose()), [geometries]);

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

function UserBust({ materials }: { materials: SculptureMaterials }) {
    const geometries = useMemo(() => {
        const bustProfile = [
            new THREE.Vector2(0, 0.34),
            new THREE.Vector2(0.19, 0.34),
            new THREE.Vector2(0.22, 0.2),
            new THREE.Vector2(0.48, 0.08),
            new THREE.Vector2(0.82, -0.08),
            new THREE.Vector2(1.02, -0.34),
            new THREE.Vector2(1.08, -0.68),
            new THREE.Vector2(0.96, -0.98),
            new THREE.Vector2(0, -1.08),
        ];
        const bust = new THREE.LatheGeometry(bustProfile, 64);
        bust.scale(1, 1, 0.52);

        return {
            head: new THREE.SphereGeometry(0.57, 48, 48),
            bust,
            halo: new THREE.TorusGeometry(1.34, 0.025, 10, 72),
        };
    }, []);

    useEffect(() => () => Object.values(geometries).forEach((geometry) => geometry.dispose()), [geometries]);

    return (
        <group position={[0, -0.08, 0]}>
            <mesh geometry={geometries.head} material={materials.shell} position={[0, 0.94, 0]} />
            <mesh geometry={geometries.bust} material={materials.shell} position={[0, -0.08, 0]} />
            <mesh
                geometry={geometries.halo}
                material={materials.accent}
                position={[0, 0.08, -0.43]}
            />
        </group>
    );
}

function Handset({ materials }: { materials: SculptureMaterials }) {
    const geometries = useMemo(() => {
        const silhouette = new THREE.Shape();
        silhouette.moveTo(-0.7, -1.34);
        silhouette.bezierCurveTo(-0.78, -1.12, -0.68, -0.92, -0.48, -0.84);
        silhouette.lineTo(-0.16, -0.7);
        silhouette.bezierCurveTo(0.04, -0.36, 0.18, 0.1, 0.2, 0.64);
        silhouette.lineTo(0.12, 0.88);
        silhouette.lineTo(-0.02, 1.02);
        silhouette.bezierCurveTo(-0.1, 1.24, 0.04, 1.44, 0.28, 1.5);
        silhouette.lineTo(0.76, 1.48);
        silhouette.bezierCurveTo(1, 1.42, 1.08, 1.18, 0.94, 0.98);
        silhouette.lineTo(0.68, 0.74);
        silhouette.lineTo(0.52, 0.66);
        silhouette.bezierCurveTo(0.5, 0.16, 0.34, -0.3, 0.08, -0.7);
        silhouette.lineTo(-0.08, -0.9);
        silhouette.lineTo(0.02, -1.12);
        silhouette.bezierCurveTo(0.12, -1.34, -0.04, -1.54, -0.28, -1.58);
        silhouette.lineTo(-0.54, -1.52);
        silhouette.bezierCurveTo(-0.68, -1.48, -0.74, -1.42, -0.7, -1.34);

        const body = new THREE.ExtrudeGeometry(silhouette, {
            depth: 0.46,
            bevelEnabled: true,
            bevelSegments: 6,
            bevelSize: 0.075,
            bevelThickness: 0.075,
            curveSegments: 32,
            steps: 1,
        });
        body.translate(0, 0, -0.23);
        body.computeVertexNormals();

        return {
            body,
            earpiece: new RoundedBoxGeometry(0.82, 0.6, 0.78, 8, 0.2),
        };
    }, []);

    useEffect(() => () => Object.values(geometries).forEach((geometry) => geometry.dispose()), [geometries]);

    return (
        <group rotation={[0.1, -0.22, -0.62]}>
            <mesh geometry={geometries.body} material={materials.shell} />
            <mesh
                geometry={geometries.earpiece}
                material={materials.shell}
                position={[0.5, 1.2, 0]}
                rotation={[0, 0, -0.06]}
            />
            <mesh
                geometry={geometries.earpiece}
                material={materials.shell}
                position={[-0.34, -1.27, 0]}
                rotation={[0, 0, -0.18]}
            />
        </group>
    );
}

function OrganicCore({
    materials,
    pulsingRef,
    active,
    reducedMotion,
}: {
    materials: SculptureMaterials;
    pulsingRef?: MutableRefObject<boolean>;
    active: boolean;
    reducedMotion: boolean;
}) {
    const meshRef = useRef<THREE.Mesh>(null);
    const noise3D = useMemo(() => createNoise3D(), []);
    const geometry = useMemo(() => new THREE.SphereGeometry(1.55, 64, 48), []);
    const originalPositions = useMemo(
        () => new Float32Array(geometry.attributes.position.array),
        [geometry],
    );

    useEffect(() => () => geometry.dispose(), [geometry]);

    /* eslint-disable react-hooks/immutability -- Three.js buffer attributes are imperative GPU resources. */
    useFrame(({ clock }) => {
        if (!meshRef.current || !active || reducedMotion || document.hidden) return;

        const time = clock.getElapsedTime();
        const positions = geometry.attributes.position.array as Float32Array;
        const pulse = pulsingRef?.current ? 1 + Math.sin(time * 5.5) * 0.035 : 1;

        for (let index = 0; index < positions.length; index += 3) {
            const x = originalPositions[index];
            const y = originalPositions[index + 1];
            const z = originalPositions[index + 2];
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

export function SectionSculptures({
    pulsingRef,
    themeRef,
    shapeRef,
    reducedMotion,
}: SectionSculpturesProps) {
    const homeRef = useRef<THREE.Group>(null);
    const workRef = useRef<THREE.Group>(null);
    const aboutRef = useRef<THREE.Group>(null);
    const contactRef = useRef<THREE.Group>(null);
    const initialShape = shapeRef?.current ?? 'home';
    const blends = useRef<Record<ShapeKey, number>>({
        home: initialShape === 'home' ? 1 : 0,
        work: initialShape === 'work' ? 1 : 0,
        about: initialShape === 'about' ? 1 : 0,
        contact: initialShape === 'contact' ? 1 : 0,
    });

    const materials = useMemo<SculptureMaterials>(() => ({
        shell: new THREE.MeshPhysicalMaterial({
            color: '#394157',
            metalness: 0.42,
            roughness: 0.31,
            clearcoat: 0.48,
            clearcoatRoughness: 0.26,
        }),
        accent: new THREE.MeshPhysicalMaterial({
            color: '#4d6cff',
            emissive: '#1736b8',
            emissiveIntensity: 0.32,
            metalness: 0.42,
            roughness: 0.24,
        }),
        detail: new THREE.MeshPhysicalMaterial({
            color: '#171c29',
            metalness: 0.56,
            roughness: 0.29,
        }),
    }), []);
    const themeColors = useMemo(() => ({
        darkShell: new THREE.Color('#394157'),
        lightShell: new THREE.Color('#d8deec'),
        darkDetail: new THREE.Color('#171c29'),
        lightDetail: new THREE.Color('#78839d'),
        darkAccent: new THREE.Color('#4d6cff'),
        lightAccent: new THREE.Color('#3557f2'),
    }), []);

    useEffect(() => () => Object.values(materials).forEach((material) => material.dispose()), [materials]);

    /* eslint-disable react-hooks/immutability -- Three.js materials are designed for imperative frame updates. */
    useFrame(({ clock, size }, delta) => {
        const activeShape = shapeRef?.current ?? 'home';
        const compactLayout = size.width <= 768;
        const isLight = themeRef?.current === 'light';
        const shellTarget = isLight ? themeColors.lightShell : themeColors.darkShell;
        const detailTarget = isLight ? themeColors.lightDetail : themeColors.darkDetail;
        const accentTarget = isLight ? themeColors.lightAccent : themeColors.darkAccent;
        const colorSpeed = 1 - Math.exp(-delta * 4.5);

        materials.shell.color.lerp(shellTarget, colorSpeed);
        materials.detail.color.lerp(detailTarget, colorSpeed);
        materials.accent.color.lerp(accentTarget, colorSpeed);
        materials.shell.metalness = THREE.MathUtils.lerp(materials.shell.metalness, isLight ? 0.68 : 0.42, colorSpeed);
        materials.shell.roughness = THREE.MathUtils.lerp(materials.shell.roughness, isLight ? 0.25 : 0.31, colorSpeed);

        const groups: Array<[ShapeKey, THREE.Group | null]> = [
            ['home', homeRef.current],
            ['work', workRef.current],
            ['about', aboutRef.current],
            ['contact', contactRef.current],
        ];
        const transitionSpeed = reducedMotion ? 1 : 1 - Math.exp(-delta * 5.2);

        groups.forEach(([key, group]) => {
            if (!group) return;
            blends.current[key] = THREE.MathUtils.lerp(
                blends.current[key],
                key === activeShape ? 1 : 0,
                transitionSpeed,
            );
            const visibility = THREE.MathUtils.smootherstep(blends.current[key], 0, 1);
            const baseScale = key === 'home'
                ? compactLayout ? 0.7 : 0.78
                : key === 'work'
                    ? compactLayout ? 0.58 : 0.78
                    : key === 'about'
                        ? compactLayout ? 0.52 : 0.62
                        : compactLayout ? 0.66 : 0.78;
            group.scale.setScalar(Math.max(visibility * baseScale, 0.0001));
            group.position.x = key === 'home'
                ? compactLayout ? 0.24 : 0.52
                : key === 'about'
                    ? compactLayout ? 0.3 : -0.15
                    : compactLayout ? 0.22 : key === 'work' ? 0.62 : 0.7;
            group.position.y = key === 'work' ? 0.1 : key === 'contact' ? 0.08 : 0;
            group.position.z = (1 - visibility) * -0.45;
            group.visible = visibility > 0.002;
        });

        if (reducedMotion || document.hidden) return;

        const time = clock.getElapsedTime();
        if (workRef.current) {
            workRef.current.rotation.x = -0.08;
            workRef.current.rotation.y = Math.sin(time * 0.28) * 0.24;
        }
        if (aboutRef.current) {
            aboutRef.current.rotation.y = Math.sin(time * 0.24) * 0.16;
            aboutRef.current.position.y = Math.sin(time * 0.48) * 0.035;
        }
        if (contactRef.current) {
            contactRef.current.rotation.y = Math.sin(time * 0.22) * 0.18;
            contactRef.current.position.y = 0.08 + Math.sin(time * 0.42) * 0.04;
        }
    });
    /* eslint-enable react-hooks/immutability */

    return (
        <group>
            <group ref={homeRef}>
                <OrganicCore
                    materials={materials}
                    pulsingRef={pulsingRef}
                    active={(shapeRef?.current ?? 'home') === 'home'}
                    reducedMotion={reducedMotion}
                />
            </group>
            <group ref={workRef}>
                <Briefcase materials={materials} />
            </group>
            <group ref={aboutRef}>
                <UserBust materials={materials} />
            </group>
            <group ref={contactRef}>
                <Handset materials={materials} />
            </group>
        </group>
    );
}
