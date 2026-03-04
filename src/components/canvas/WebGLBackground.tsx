import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createNoise3D } from 'simplex-noise';
import styles from './WebGLBackground.module.css';
import { type ShapeKey } from '../../utils/shapeKey';

// Re-export so existing imports keep working
export type { ShapeKey };
export { getShapeKey } from '../../utils/shapeKey';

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

        /* ---- WORK: valigetta — corpo rettangolare + maniglia ad arco ---- */
        if (shapeKey === 'work') {
            // Proporzioni briefcase: larga, piatta, profondità media
            const hx = 1.58;  // semi-larghezza → totale 3.16
            const hy = 0.70;  // semi-altezza   → totale 1.40 (flat)
            const hz = 0.92;  // semi-profondità → totale 1.84

            const absNx = Math.abs(nx);
            const absNy = Math.abs(ny);
            const absNz = Math.abs(nz);

            // Ray-box intersection: il t più piccolo proietta il vertice sulla faccia più vicina
            const txB = absNx > 0.001 ? hx / absNx : Infinity;
            const tyB = absNy > 0.001 ? hy / absNy : Infinity;
            const tzB = absNz > 0.001 ? hz / absNz : Infinity;
            const tBox = Math.min(txB, tyB, tzB);

            tx = nx * tBox;
            ty = ny * tBox;
            tz = nz * tBox;

            // Maniglia: calotta polare superiore → arco semicircolare centrato
            const xzLen = Math.sqrt(nx * nx + nz * nz);
            const capR = 0.36; // calotta stretta → selezione pulita dei vertici maniglia
            if (ny > 0 && xzLen < capR) {
                const u = Math.max(-1, Math.min(1, nx / capR)); // [-1,+1] lungo X

                const archHalfW = 0.62;  // metà larghezza maniglia (40% del box)
                const archHeight = 0.54; // altezza arco sopra il tetto del box
                const baseY = hy;   // attacco esatto al tetto — nessun gap

                // Semicerchio: al centro l'arco è al picco, agli estremi tocca il box
                tx = u * archHalfW;
                ty = baseY + archHeight * Math.sqrt(Math.max(0, 1 - u * u));
                tz = nz * 0.07; // cinghia sottile in Z
            }

            /* ---- ABOUT: icona persona — testa + collo + busto ---- */
        } else if (shapeKey === 'about') {
            const NECK_TOP = 0.26;  // soglia testa/collo
            const NECK_BOT = 0.09;  // soglia collo/busto

            const headR = 1.0;   // raggio sfera testa
            const headCY = 0.76;   // centro Y della testa

            const neckR = 0.17;  // raggio cilindro collo (stretto)
            const neckTopY = 0.24;  // Y in cui il collo si stacca dalla testa
            const neckBotY = 0.04;  // Y in cui il collo si attacca al busto

            if (ny > NECK_TOP) {
                // TESTA — sfera uniforme
                tx = nx * headR;
                ty = ny * headR + headCY;
                tz = nz * headR;

            } else if (ny > NECK_BOT) {
                // COLLO — cilindro stretto, Y lineare tra neckTopY e neckBotY
                const xzLen = Math.sqrt(nx * nx + nz * nz) || 0.001;
                const β = (ny - NECK_BOT) / (NECK_TOP - NECK_BOT); // 1=top, 0=bot
                tx = (nx / xzLen) * neckR;
                ty = neckBotY + β * (neckTopY - neckBotY);
                tz = (nz / xzLen) * neckR;

            } else {
                // BUSTO — mezzovale con top ad arco che parte dal fondo del collo
                const bodyW = 1.28;   // semi-larghezza spalle
                const bodyD = 0.70;   // semi-profondità (Z)
                const archTopY = 0.02;   // picco arco al centro (raccordo con collo)
                const archDrop = 0.28;   // caduta dell'arco verso i lati
                const bodyBotY = -1.06;  // fondo del busto

                const xzLen = Math.sqrt(nx * nx + nz * nz) || 0.001;
                tx = (nx / xzLen) * bodyW;
                tz = (nz / xzLen) * bodyD;

                const α = Math.max(0, (NECK_BOT - ny) / (NECK_BOT + 1.0));
                const xFrac = Math.abs(tx) / bodyW;
                const topY = archTopY - archDrop * xFrac * xFrac;
                ty = topY + α * (bodyBotY - topY);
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

    // Per-vertex colour buffer (rainbow in light, slate in dark)
    const colorBuf = useMemo(() => {
        const buf = new Float32Array(geo.attributes.position.count * 3);
        geo.setAttribute('color', new THREE.BufferAttribute(buf, 3));
        return buf;
    }, [geo]);
    const hslColor = useMemo(() => new THREE.Color(), []);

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
        // flatShading computes face normals at render time — no need to recompute vertex normals

        meshRef.current.rotation.y = t * 0.08;
        meshRef.current.rotation.x = t * 0.04;

        const isLight = themeRef?.current === 'light';
        const pulsing = pulsingRef?.current ?? false;
        const blink = pulsing ? (Math.sin(t * 8) + 1) / 2 : 0;

        /* Per-vertex colours: rainbow spectrum in light theme, slate in dark */
        const count = geo.attributes.position.count;
        const posArr = geo.attributes.position.array as Float32Array;
        for (let i = 0; i < count; i++) {
            const px = posArr[i * 3], py = posArr[i * 3 + 1], pz = posArr[i * 3 + 2];
            const pr = Math.sqrt(px * px + py * py + pz * pz) || 1;
            if (isLight) {
                // Hue cycles across the Y axis + slow time drift
                const hue = ((py / pr * 0.5 + 0.5) + t * 0.10) % 1;
                const lightness = pulsing ? 0.52 + blink * 0.18 : 0.52;
                hslColor.setHSL(hue, 1.0, lightness);
            } else {
                // Dark theme: uniform slate, pulse drifts toward gold
                if (pulsing) {
                    hslColor.setHSL(0.13 * blink, 0.55 * blink, 0.42 + blink * 0.15);
                } else {
                    hslColor.set('#606887');
                }
            }
            colorBuf[i * 3] = hslColor.r;
            colorBuf[i * 3 + 1] = hslColor.g;
            colorBuf[i * 3 + 2] = hslColor.b;
        }
        (geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;

        /* Material properties — lerped per theme */
        if (matRef.current) {
            const tgtRoughness = isLight ? 0.10 : 0.38;
            const tgtMetalness = isLight ? 0.82 : 0.22;
            const tgtOpacity = isLight ? 0.88 : 0.80;
            matRef.current.roughness += (tgtRoughness - matRef.current.roughness) * 0.04;
            matRef.current.metalness += (tgtMetalness - matRef.current.metalness) * 0.04;
            matRef.current.opacity += (tgtOpacity - matRef.current.opacity) * 0.04;
            matRef.current.emissiveIntensity = pulsing ? blink * 0.25 : 0;
        }
    });

    return (
        <mesh ref={meshRef} geometry={geo}>
            <meshPhysicalMaterial
                ref={matRef}
                vertexColors
                emissive="#ffffff"
                emissiveIntensity={0}
                roughness={0.38}
                metalness={0.22}
                flatShading
                transparent
                opacity={0.80}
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
