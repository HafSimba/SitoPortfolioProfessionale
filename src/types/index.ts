/* ============================================================
   TypeScript Interfaces — Portfolio Data Model
   ============================================================ */

export interface Credit {
    name: string;
    role: string;
}

export interface BehanceStats {
    likes: number;
    views: number;
}

export interface MediaAsset {
    src: string;
    alt: string;
    format: 'image' | 'video';
    width?: number;
    height?: number;
}

export interface Project {
    id: string;
    order: number;
    title: string;
    discipline: string;
    year: number;
    description: string;
    credits: Credit[];
    stats?: BehanceStats;
    coverImage: string;
    assets: MediaAsset[];
    darkTheme?: boolean; // Some projects impose a dark background
    url?: string; // External project URL (opens in new tab)
    detailPath?: string; // Custom internal route for an extended case study
}

export type Locale = 'en' | 'it';

export interface NavItem {
    index: string; // '01', '02', etc.
    labelKey: string; // i18n key
    path: string;
}
