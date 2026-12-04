import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import posthog from 'posthog-js';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './components/atoms/atoms.css';
import './components/molecules/molecules.css';
import './components/organisms/organisms.css';
import './components/templates/templates.css';
import './components/pages/pages.css';
import './styles/effects.css';

const { VITE_POSTHOG_KEY, VITE_POSTHOG_HOST } = import.meta.env;

if (VITE_POSTHOG_KEY) {
  posthog.init(VITE_POSTHOG_KEY, {
    api_host: VITE_POSTHOG_HOST,
    defaults: '2026-05-30',
    // Task text is user content and must never leave the browser. Dead clicks sends
    // element text even with autocapture off, and the project settings can enable it.
    autocapture: false,
    capture_dead_clicks: false,
    session_recording: {
      maskAllInputs: true,
      maskTextSelector: '*',
      // Task titles also appear in these attributes.
      maskAttributeFn: (name, value) => (name === 'aria-label' || name === 'title' ? '***' : value),
    },
    enable_recording_console_log: false,
    capture_exceptions: true,
  });
  posthog.register({ app_version: import.meta.env.VITE_APP_VERSION });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
