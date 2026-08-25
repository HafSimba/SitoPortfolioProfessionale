import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import resourcesToBackend from 'i18next-resources-to-backend';

const localeLoaders = {
    it: () => import('../data/locales/it.json'),
    en: () => import('../data/locales/en.json'),
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .use(resourcesToBackend((language: string) =>
        localeLoaders[language as keyof typeof localeLoaders]?.()
            ?? localeLoaders.it()
    ))
    .init({
        fallbackLng: 'it',
        supportedLngs: ['it', 'en'],
        detection: {
            order: ['path', 'localStorage', 'navigator'],
            lookupFromPathIndex: 0,
        },
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
