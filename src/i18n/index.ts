import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import resourcesToBackend from 'i18next-resources-to-backend';

// Translations are loaded lazily after first paint — each locale JSON becomes
// its own async chunk, reducing the synchronous parse cost at boot time.
i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .use(resourcesToBackend(
        (language: string) => import(`../data/locales/${language}.json`)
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
