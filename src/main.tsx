import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { normalizePathname } from './routes.ts';

const rootElement = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const prerenderedRoute = rootElement.getAttribute('data-route');
const currentRoute = normalizePathname(window.location.pathname);

if (rootElement.hasChildNodes() && prerenderedRoute === currentRoute && !window.location.hash) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
