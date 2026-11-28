/**
 * Build-time configuration, read once from `import.meta.env`.
 * Every VITE_* variable the app understands is listed here; nothing else reads the environment.
 */
export interface AppConfig {
  /** Base URL of the backend API. Relative (`/api`) behind the bundled nginx, absolute for local development. */
  apiUrl: string;
  /** Language used on first load: `en` or `hr`. */
  defaultLocale: 'en' | 'hr';
  hideLanguagePicker: boolean;
  /** When set, the login page shows a one-click button that signs in with the public demo credentials. */
  demo: { enabled: boolean; email: string; password: string };
}

export function readConfig(env: Record<string, string | undefined>): AppConfig {
  return {
    apiUrl: env.VITE_API_URL ?? 'http://localhost:3001',
    defaultLocale: env.VITE_I18N_DEFAULT_LOCALE === 'hr' ? 'hr' : 'en',
    hideLanguagePicker: env.VITE_HIDE_LANGUAGE_PICKER === 'true',
    demo: {
      enabled: env.VITE_DEMO_MODE === 'true',
      email: env.VITE_DEMO_EMAIL ?? '',
      password: env.VITE_DEMO_PASSWORD ?? '',
    },
  };
}

export const config = readConfig(import.meta.env);
