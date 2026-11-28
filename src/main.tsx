import './app/index.css';
import './shared/i18n';

import React from 'react';
import ReactDOM from 'react-dom/client';

import { App } from './app/app.tsx';
import { colorVariables } from './shared/ui/theme.ts';

// Colors for the plain stylesheets come from the same tokens as the components.
Object.entries(colorVariables()).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
