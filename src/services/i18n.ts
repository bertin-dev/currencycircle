import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import 'intl-pluralrules'; // Polyfill pour gérer les pluriels

// Import des fichiers de traduction
import en from '../locales/en.json';
import fr from '../locales/fr.json';

// Définir les types des ressources pour une meilleure auto-complétion
type TranslationResources = typeof en & typeof fr;

// Initialisation d'i18n
i18n
    .use(initReactI18next) // Passe i18n à React
    .init({
        compatibilityJSON: 'v4',
        fallbackLng: 'en', // Langue par défaut si celle du système n'est pas supportée
        lng: Localization.locale.startsWith('fr') ? 'fr' : 'en', // Détection de la langue du système
        resources: {
            en: { translation: en },
            fr: { translation: fr },
        },
        interpolation: {
            escapeValue: false, // React s'occupe déjà de l'échappement des valeurs
        },
    });

export default i18n;
