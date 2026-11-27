import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import HomePage from './components/pages/HomePage.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './components/atoms/atoms.css';
import './components/molecules/molecules.css';
import './components/organisms/organisms.css';
import './components/templates/templates.css';
import './components/pages/pages.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HomePage />
  </StrictMode>,
);
