import type { Project } from '../types';

/* ============================================================
   Projects Data — Single source of truth.
   Components must NEVER hardcode these values.
   ============================================================ */

export const projects: Project[] = [
    {
        id: 'priv',
        order: 1,
        title: 'Priv',
        discipline: 'Android / Security / Kotlin',
        year: 2026,
        description:
            'Vault multimediale Android completamente offline: cifra immagini e video sul dispositivo, li organizza in album e li ripristina nella galleria senza cloud, account o telemetria.',
        credits: [],
        coverImage: '/images/projects/priv-icon.png',
        assets: [],
        detailPath: '/projects/priv',
    },
    {
        id: 'freccia-nera',
        order: 2,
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
        id: 'cleanroom-italia',
        order: 3,
        title: 'Cleanroom Italia',
        discipline: 'BAIT Service / Stagista',
        year: 2026,
        description:
            'Sito web realizzato per Cleanroom Italia durante lo stage presso BAIT Service, con focus su presentazione aziendale, chiarezza informativa e navigazione responsive.',
        credits: [],
        coverImage: '/images/projects/cleanroomitalia-cover.jpg',
        assets: [],
        url: 'https://cleanroomitalia.com/',
    },
    {
        id: 'trainer-ai-delta',
        order: 4,
        title: 'Progetto Tesina Corso ITS',
        discipline: 'Trainer AI Delta / Web Development',
        year: 2026,
        description:
            'Progetto tesina del corso ITS realizzato come Trainer AI Delta, con focus su sviluppo web e presentazione del concept in una piattaforma pubblicata online.',
        credits: [],
        coverImage: '/favicon.svg',
        assets: [],
        url: 'https://trainer-ai-delta.vercel.app/',
    },
    {
        id: 'portfolio-interattivo',
        order: 5,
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
];

export const getProjectById = (id: string): Project | undefined =>
    projects.find((p) => p.id === id);
