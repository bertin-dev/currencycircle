import 'i18next';

import en from '../locales/en.json';
import fr from '../locales/fr.json';

// Définir les types pour les traductions
type TranslationResources = typeof en & typeof fr;

declare module 'i18next' {
    interface CustomTypeOptions {
        defaultNS: 'translation';
        resources: TranslationResources;
    }
}
