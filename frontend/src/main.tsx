import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/styles/fonts.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/styles/tokens.css';
import '@/styles/bootstrap-overrides.css';
import '@/styles/typography.css';
import '@/styles/components.css';
import '@/styles/utilities.css';
import '@/styles/global.css';
import '@/locales/i18n';
import { App } from '@/App';
import { brandingConfig } from '@/config/branding';

document.title = `${brandingConfig.name} | ${brandingConfig.tagline}`;
document
  .querySelector<HTMLMetaElement>('meta[name="description"]')
  ?.setAttribute('content', brandingConfig.description);
document
  .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  ?.setAttribute('content', brandingConfig.themeColor);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
