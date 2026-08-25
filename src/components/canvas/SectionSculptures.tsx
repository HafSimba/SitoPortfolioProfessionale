import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ShapeKey } from '../../utils/shapeKey';
import { Briefcase } from './sculptures/Briefcase';
import { Handset } from './sculptures/Handset';
import { OrganicCore } from './sculptures/OrganicCore';
import type { SculptureMaterials } from './sculptures/types';
import { UserBust } from './sculptures/UserBust';

interface SectionSculpturesProps {
    pulsingRef?: MutableRefObject<boolean>;
    themeRef?: MutableRefObject<string>;
    shapeRef?: MutableRefObject<ShapeKey>;
    reducedMotion: boolean;
}

const BASE_SCALE: Record<ShapeKey, { desktop: number; mobile: number }> = {
    home: { desktop: 0.78, mobile: 0.7 },
    work: { desktop: 0.78, mobile: 0.58 },
    about: { desktop: 0.62, mobile: 0.52 },
    contact: { desktop: 0.78, mobile: 0.66 },
};

export function SectionSculptures({ pulsingRef, themeRef, shapeRef, reducedMotion }: SectionSculpturesProps) {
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
            color: '#394157', metalness: 0.42, roughness: 0.31,
            clearcoat: 0.48, clearcoatRoughness: 0.26,
        }),
        accent: new THREE.MeshPhysicalMaterial({
            color: '#4d6cff', emissive: '#1736b8', emissiveIntensity: 0.32,
            metalness: 0.42, roughness: 0.24,
        }),
        detail: new THREE.MeshPhysicalMaterial({
            color: '#171c29', metalness: 0.56, roughness: 0.29,
        }),
    }), []);
    const colors = useMemo(() => ({
        darkShell: new THREE.Color('#394157'),
        lightShell: new THREE.Color('#d8deec'),
        darkDetail: new THREE.Color('#171c29'),
        lightDetail: new THREE.Color('#78839d'),
        darkAccent: new THREE.Color('#4d6cff'),
        lightAccent: new THREE.Color('#3557f2'),
    }), []);

    useEffect(() => () => Object.values(materials).forEach((item) => item.dispose()), [materials]);

    /* eslint-disable react-hooks/immutability -- Three.js materials and groups are imperative render resources. */
    useFrame(({ clock, size }, delta) => {
        const activeShape = shapeRef?.current ?? 'home';
        const mobile = size.width <= 768;
        const light = themeRef?.current === 'light';
        const speed = 1 - Math.exp(-delta * 4.5);

        materials.shell.color.lerp(light ? colors.lightShell : colors.darkShell, speed);
        materials.detail.color.lerp(light ? colors.lightDetail : colors.darkDetail, speed);
        materials.accent.color.lerp(light ? colors.lightAccent : colors.darkAccent, speed);
        materials.shell.metalness = THREE.MathUtils.lerp(materials.shell.metalness, light ? 0.68 : 0.42, speed);
        materials.shell.roughness = THREE.MathUtils.lerp(materials.shell.roughness, light ? 0.25 : 0.31, speed);

        const groups: Array<[ShapeKey, THREE.Group | null]> = [
            ['home', homeRef.current], ['work', workRef.current],
            ['about', aboutRef.current], ['contact', contactRef.current],
        ];
        const transition = reducedMotion ? 1 : 1 - Math.exp(-delta * 5.2);

        groups.forEach(([key, group]) => {
            if (!group) return;
            blends.current[key] = THREE.MathUtils.lerp(blends.current[key], key === activeShape ? 1 : 0, transition);
            const visibility = THREE.MathUtils.smootherstep(blends.current[key], 0, 1);
            group.scale.setScalar(Math.max(visibility * BASE_SCALE[key][mobile ? 'mobile' : 'desktop'], 0.0001));
            group.position.x = key === 'home'
                ? mobile ? 0.24 : 0.52
                : key === 'about'
                    ? mobile ? 0.3 : -0.15
                    : mobile ? 0.22 : key === 'work' ? 0.62 : 0.7;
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
            <group ref={workRef}><Briefcase materials={materials} /></group>
            <group ref={aboutRef}><UserBust materials={materials} /></group>
            <group ref={contactRef}><Handset materials={materials} /></group>
        </group>
    );
}
