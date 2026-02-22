import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createNoise3D } from 'simplex-noise';
import styles from './WebGLBackground.module.css';

/* ============================================================
   Shape keys — one per route section
   ============================================================ */
export type ShapeKey = 'home' | 'work' | 'about' | 'contact';

export function getShapeKey(pathname: string): ShapeKey {
    const p = pathname.replace(/^\/en/, '');
    if (p.startsWith('/work')) return 'work';
    if (p.startsWith('/about')) return 'about';
    if (p.startsWith('/contact')) return 'contact';
    return 'home';
}

/* ============================================================
   Compute target vertex positions for each shape.
   All shapes are derived from the same icosahedron — purely
   procedural, no external assets.
   ============================================================ */
function computeTargetPositions(
    shapeKey: ShapeKey,
    originalPositions: Float32Array,
): Float32Array {
    const target = new Float32Array(originalPositions.length);

    for (let i = 0; i < originalPositions.length; i += 3) {
        const ox = originalPositions[i];
        const oy = originalPositions[i + 1];
        const oz = originalPositions[i + 2];

        const r = Math.sqrt(ox * ox + oy * oy + oz * oz) || 1;
        const nx = ox / r;
        const ny = oy / r;
        const nz = oz / r;

        let tx = ox, ty = oy, tz = oz;

        /* ---- WORK: valigetta — box projection + maniglia ad arco ---- */
        if (shapeKey === 'work') {
            // Box half-dimensions (wide, flat, moderate depth)
            const hx = 1.52;
            const hy = 0.80;
            const hz = 1.02;

            const absNx = Math.abs(nx);
            const absNy = Math.abs(ny);
            const absNz = Math.abs(nz);

            // Ray-box intersection: smallest t puts vertex on nearest face
            const txB = absNx > 0.001 ? hx / absNx : Infinity;
            const tyB = absNy > 0.001 ? hy / absNy : Infinity;
            const tzB = absNz > 0.001 ? hz / absNz : Infinity;
            const tBox = Math.min(txB, tyB, tzB);

            tx = nx * tBox;
            ty = ny * tBox;
            tz = nz * tBox;

            // Maniglia: vertici nella calotta polare superiore → arco parabolico
            const xzLen = Math.sqrt(nx * nx + nz * nz);
            const capR = 0.44; // raggio della calotta (in coordinate normalizzate)
            if (ny > 0 && xzLen < capR) {
                const u = nx / capR;             // -1 (sinistra) → +1 (destra)
                const archHalfW = 0.40;          // metà larghezza maniglia
                const archHeight = 0.38;         // altezza dell'arco sopra il box
                const archBaseY = hy + 0.05;   // attacco della maniglia (top del box)

                tx = u * archHalfW;
                ty = archBaseY + archHeight * (1.0 - u * u); // parabola: picco al centro
                tz = nz * 0.10;                 // maniglia sottile in Z
            }

            /* ---- ABOUT: busto utente ---- */
        } else if (shapeKey === 'about') {
            if (ny > 0.30) {
                // Testa — sfera compatta spostata in alto, leggermente più profonda in Z
                tx = ox * 0.70;
                ty = oy * 0.70 + 0.32;
                tz = oz * 0.78; // Z leggermente > X → testa non schiacciata
            } else if (ny > 0.05) {
                // Collo — stretto cilindro, X e Z disaccoppiati
                const α = (ny - 0.05) / (0.30 - 0.05);
                const xS = 0.17 + 0.53 * α; // 0.17 (fondo) → 0.70 (attacco testa)
                const zS = 0.22 + 0.56 * α; // leggermente più largo in Z
                tx = nx * r * xS;
                ty = oy;
                tz = nz * r * zS;
            } else if (ny > -0.32) {
                // Spalle / petto — X largo, Z con vera profondità (busto reale)
                const β = (ny + 0.32) / (0.05 + 0.32);
                const xS = 0.95 + 0.60 * β; // 0.95 (vita) → 1.55 (spalle)
                const zS = 0.62 + 0.28 * β; // 0.62 (vita) → 0.90 (spalle/petto)
                tx = nx * r * xS;
                ty = oy * 0.82;
                tz = nz * r * zS;
            } else {
                // Torso inferiore — X si stringe, Z rimane presente
                const γ = Math.max(0, (ny + 1.0) / (1.0 - 0.32));
                const xS = 0.48 + 0.47 * γ;
                const zS = 0.50 + 0.12 * γ;
                tx = nx * r * xS;
                ty = oy * 0.68;
                tz = nz * r * zS;
            }

            /* ---- CONTACT: cornetta telefonica ---- */
        } else if (shapeKey === 'contact') {
            // Handset axis tilted ~60° in XY plane
            const axLen = Math.sqrt(0.52 * 0.52 + 0.85 * 0.85);
            const eax = 0.52 / axLen; // earpiece direction X
            const eay = 0.85 / axLen; // earpiece direction Y

            // Dot product with each lobe direction (Z component = 0)
            const dEar = nx * eax + ny * eay;
            const dMouth = -nx * eax - ny * eay; // opposite

            // Gaussian bumps — smaller σ → tighter lobes → longer bridge
            const σ = 0.26;
            const bumpEar = Math.exp(-Math.pow(1 - dEar, 2) / (σ * σ));
            const bumpMouth = Math.exp(-Math.pow(1 - dMouth, 2) / (σ * σ));
            const bulge = bumpEar + bumpMouth; // 0 at bridge, ~1 at lobes

            // Smaller lobe peaks (0.38 + 0.62 → max r*1.00) + squeezed bridge
            const newR = r * (0.38 + 0.62 * bulge);

            // 1. Parametri curvatura e appiattimento
            const archIntensity = 0.72; // Arco molto accentuato
            const flattenBase = 0.40;   // Forte schiacciamento Z al centro del ponte
            const flattenRange = 0.55;  // Recupero pieno verso i bulbi

            // 2. Fattore arco — lineare (non quadratico) per una curva più continua
            const safeBulge = Math.min(1.0, bulge);
            const archFactor = (1.0 - safeBulge) * archIntensity;

            // 3. Appiattimento Z — ~0.40 al centro, ~0.95 alle punte
            const flattenZ = flattenBase + (flattenRange * safeBulge);

            // 4. Applicazione
            tx = nx * newR;
            ty = ny * newR;
            tz = (nz * newR * flattenZ) + archFactor;

            /* ---- HOME: organic blob (no modification, noise does the work) ---- */
        } // else: tx=ox, ty=oy, tz=oz → original

        target[i] = tx;
        target[i + 1] = ty;
        target[i + 2] = tz;
    }

    return target;
}

/* ============================================================
   Morphing mesh — deformed icosahedron with Simplex Noise
   ============================================================ */
interface MorphingShapeProps {
    pulsingRef?: React.MutableRefObject<boolean>;
    themeRef?: React.MutableRefObject<string>;
    shapeRef?: React.MutableRefObject<ShapeKey>;
}

function MorphingShape({ pulsingRef, themeRef, shapeRef }: MorphingShapeProps) {
    const meshRef = useRef<THREE.Mesh>(null!);
    const matRef = useRef<THREE.MeshPhysicalMaterial>(null!);
    const noise3D = useMemo(() => createNoise3D(), []);

    const geo = useMemo(() => new THREE.IcosahedronGeometry(1.6, 5), []);
    const originalPositions = useMemo(() => new Float32Array(geo.attributes.position.array), [geo]);

    // Mutable lerped-base positions (mutated every frame — intentional)
    const currentPositions = useMemo(() => new Float32Array(originalPositions), [originalPositions]);
    // Target shape positions — replaced when shape changes
    const targetPositions = useRef<Float32Array>(new Float32Array(originalPositions));
    // Track last shape key to detect navigation changes
    const lastShape = useRef<ShapeKey>('home');

    const normalColor = useMemo(() => new THREE.Color('#606887'), []);
    const pulseDark = useMemo(() => new THREE.Color('#f5c518'), []); // yellow
    const pulseLight = useMemo(() => new THREE.Color('#7c3aed'), []); // purple
    const lerpColor = useMemo(() => new THREE.Color('#606887'), []);

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();

        /* Detect shape change → recompute target */
        const shape = shapeRef?.current ?? 'home';
        if (shape !== lastShape.current) {
            lastShape.current = shape;
            targetPositions.current = computeTargetPositions(shape, originalPositions);
        }

        /* Lerp currentPositions toward target (~1.5 s transition at 60 fps) */
        const LERP = 0.038;
        for (let i = 0; i < currentPositions.length; i++) {
            currentPositions[i] += (targetPositions.current[i] - currentPositions[i]) * LERP;
        }

        /* Apply simplex noise on top of the lerped base */
        const positions = geo.attributes.position.array as Float32Array;
        for (let i = 0; i < positions.length; i += 3) {
            const bx = currentPositions[i];
            const by = currentPositions[i + 1];
            const bz = currentPositions[i + 2];
            const br = Math.sqrt(bx * bx + by * by + bz * bz) || 1;

            const n = noise3D(bx / br * 0.4 + t * 0.15, by / br * 0.4 + t * 0.12, bz / br * 0.4);
            // Reduce noise for box/defined shapes so edges stay recognisable
            const noiseAmt = (lastShape.current === 'work' || lastShape.current === 'about') ? 0.06 : 0.28;
            const scale = 1 + n * noiseAmt;

            positions[i] = bx * scale;
            positions[i + 1] = by * scale;
            positions[i + 2] = bz * scale;
        }

        geo.attributes.position.needsUpdate = true;
        geo.computeVertexNormals();

        meshRef.current.rotation.y = t * 0.08;
        meshRef.current.rotation.x = t * 0.04;

        /* Pulse color when AI is responding */
        if (pulsingRef?.current && matRef.current) {
            const blink = (Math.sin(t * 8) + 1) / 2;
            const target = themeRef?.current === 'light' ? pulseLight : pulseDark;
            lerpColor.copy(normalColor).lerp(target, blink * 0.85);
            matRef.current.color.copy(lerpColor);
            matRef.current.emissiveIntensity = blink * 0.3;
        } else if (matRef.current) {
            matRef.current.color.copy(normalColor);
            matRef.current.emissiveIntensity = 0;
        }
    });

    return (
        <mesh ref={meshRef} geometry={geo}>
            <meshPhysicalMaterial
                ref={matRef}
                color="#606887"
                emissive="#f5c518"
                emissiveIntensity={0}
                roughness={0.4}
                metalness={0.15}
                wireframe={false}
                transparent
                opacity={0.55}
            />
        </mesh>
    );
}

/* ============================================================
   WebGLBackground — fixed canvas behind everything
   ============================================================ */
interface WebGLBackgroundProps {
    pulsingRef?: React.MutableRefObject<boolean>;
    themeRef?: React.MutableRefObject<string>;
    shapeRef?: React.MutableRefObject<ShapeKey>;
}

export function WebGLBackground({ pulsingRef, themeRef, shapeRef }: WebGLBackgroundProps) {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    return (
        <div className={styles.canvasWrapper} aria-hidden="true">
            <p className="sr-only">
                An animated three-dimensional shape that morphs and materialises in the
                background, illustrating the concept of materialising shapes.
            </p>

            <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0, isMobile ? 7 : 4], fov: isMobile ? 50 : 55 }}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.4} />
                <directionalLight position={[3, 5, 3]} intensity={1.2} color="#f3f2f9" />
                <pointLight position={[-3, -2, -3]} intensity={0.5} color="#606887" />
                <MorphingShape pulsingRef={pulsingRef} themeRef={themeRef} shapeRef={shapeRef} />
            </Canvas>
        </div>
    );
}
