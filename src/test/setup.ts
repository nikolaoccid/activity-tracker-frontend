import '@testing-library/jest-dom/vitest';
import '../shared/i18n/index.ts';

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
  localStorage.clear();
});
