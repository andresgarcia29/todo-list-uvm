import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './components/atoms/atoms.css';
import './components/molecules/molecules.css';
import './components/organisms/organisms.css';
import './components/templates/templates.css';
import './components/pages/pages.css';
import './styles/effects.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
