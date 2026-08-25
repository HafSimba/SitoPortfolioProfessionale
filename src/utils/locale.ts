export type Locale = 'it' | 'en';

const ENGLISH_PREFIX = /^\/en(?=\/|$)/;

export function getLocale(pathname: string): Locale {
    return ENGLISH_PREFIX.test(pathname) ? 'en' : 'it';
}

export function stripLocale(pathname: string): string {
    return pathname.replace(ENGLISH_PREFIX, '') || '/';
}

export function localizePath(pathname: string, locale: Locale): string {
    const path = stripLocale(pathname);
    return locale === 'en' ? `/en${path === '/' ? '' : path}` : path;
}
