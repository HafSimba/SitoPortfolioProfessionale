/** Route → 3D shape mapping — kept separate so RootLayout can import it
 *  without pulling in the entire Three.js / @react-three/fiber bundle. */
export type ShapeKey = 'home' | 'work' | 'about' | 'contact';

export function getShapeKey(pathname: string): ShapeKey {
    const p = pathname.replace(/^\/en/, '');
    if (p.startsWith('/work') || p.startsWith('/projects')) return 'work';
    if (p.startsWith('/about')) return 'about';
    if (p.startsWith('/contact')) return 'contact';
    return 'home';
}
