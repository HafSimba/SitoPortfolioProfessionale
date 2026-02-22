import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import it from '../data/locales/it.json';
import en from '../data/locales/en.json';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            it: { translation: it },
            en: { translation: en },
        },
        fallbackLng: 'it',
        supportedLngs: ['it', 'en'],
        detection: {
            // Detect from URL path prefix: /en/... → 'en', everything else → 'it'
            order: ['path', 'localStorage', 'navigator'],
            lookupFromPathIndex: 0,
        },
        interpolation: {
            escapeValue: false, // React already escapes
        },
    });

export default i18n;
