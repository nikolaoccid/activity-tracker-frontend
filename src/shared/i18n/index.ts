import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { config } from '../config.ts';
import enJSON from './locale/en.json';
import hrJSON from './locale/hr.json';
i18n.use(initReactI18next).init({
  resources: {
    hr: { ...hrJSON },
    en: { ...enJSON },
  },
  lng: config.defaultLocale,
});

// Keep <html lang> in step with the UI language for screen readers and hyphenation.
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
});
document.documentElement.lang = i18n.language;
