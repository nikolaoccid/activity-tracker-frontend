import { describe, expect, it } from 'vitest';

import { readConfig } from './config.ts';

describe('readConfig', () => {
  it('has safe defaults for local development', () => {
    expect(readConfig({})).toEqual({
      apiUrl: 'http://localhost:3001',
      defaultLocale: 'en',
      hideLanguagePicker: false,
      demo: { enabled: false, email: '', password: '' },
    });
  });

  it('reads the build-time variables', () => {
    const config = readConfig({
      VITE_API_URL: '/api',
      VITE_I18N_DEFAULT_LOCALE: 'hr',
      VITE_HIDE_LANGUAGE_PICKER: 'true',
      VITE_DEMO_MODE: 'true',
      VITE_DEMO_EMAIL: 'demo@example.com',
      VITE_DEMO_PASSWORD: 'secret',
    });
    expect(config).toEqual({
      apiUrl: '/api',
      defaultLocale: 'hr',
      hideLanguagePicker: true,
      demo: { enabled: true, email: 'demo@example.com', password: 'secret' },
    });
  });

  it('falls back to English for an unknown locale and treats anything but "true" as off', () => {
    const config = readConfig({
      VITE_I18N_DEFAULT_LOCALE: 'de',
      VITE_DEMO_MODE: '1',
      VITE_HIDE_LANGUAGE_PICKER: 'yes',
    });
    expect(config).toMatchObject({ defaultLocale: 'en', hideLanguagePicker: false, demo: { enabled: false } });
  });
});
