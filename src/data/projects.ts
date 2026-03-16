import type { Project } from '../types';

/* ============================================================
   Projects Data — Single source of truth.
   Components must NEVER hardcode these values.
   ============================================================ */

export const projects: Project[] = [
    {
        id: 'freccia-nera',
        order: 1,
        title: 'FrecciaNera',
        discipline: 'Menù Ristorante / Web Development',
        year: 2026,
        description:
            "Sito web per il ristorante FrecciaNera, con menù digitale interattivo ottimizzato per la consultazione mobile. Il progetto comprende la progettazione UI, lo sviluppo front-end e il deploy su Vercel, con focus su performance, leggibilità e semplicità d'uso per i clienti del locale.",
        credits: [],
        coverImage: '/images/projects/freccia-nera-cover.jpg',
        assets: [],
        url: 'https://freccia-nera.vercel.app',
    },
    {
        id: 'portfolio-interattivo',
        order: 2,
        title: 'Portfolio Interattivo',
        discipline: 'ex Sito Portfolio / UX 3D Test',
        year: 2025,
        description:
            "Precedente sito portfolio personale sviluppato come banco di prova per esperienze 3D interattive e UX non convenzionale. Realizzato con Three.js e tecniche di rendering WebGL, ha permesso di esplorare le potenzialità del 3D in-browser applicato all'identità personale.",
        credits: [],
        coverImage: '/images/projects/portfolio-interattivo-cover.jpg',
        assets: [],
        url: 'https://gianluca-giaffreda.vercel.app',
    },
    {
        id: 'project-8gz0e',
        order: 3,
        title: 'TrAInerProject',
        discipline: 'Web Development',
        year: 2026,
        description:
            'Progetto web sviluppato e pubblicato su Vercel.',
        credits: [],
        coverImage: '/images/projects/project-8gz0e-cover.jpg',
        assets: [],
        url: 'https://project-8gz0e.vercel.app/',
    },
];

export const getProjectById = (id: string): Project | undefined =>
    projects.find((p) => p.id === id);
