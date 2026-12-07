import { createRoot } from 'react-dom/client';
import { PlasmicCanvasHost } from '@plasmicapp/loader-react';

import App from './App.tsx';
import './index.css';
import './plasmic-init';

// Keep the Plasmic editor host separate
// from the public Kevgear website.
const isPlasmicHost =
  window.location.pathname.replace(/\/+$/, '') === '/plasmic-host';

createRoot(document.getElementById('root')!).render(
  isPlasmicHost ? <PlasmicCanvasHost /> : <App />
);
