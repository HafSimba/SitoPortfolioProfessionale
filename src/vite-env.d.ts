/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_OPENROUTER_API_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

// @fontsource-variable packages are CSS-only — no TS types needed
declare module '@fontsource-variable/inter';
declare module '@fontsource-variable/jetbrains-mono';
