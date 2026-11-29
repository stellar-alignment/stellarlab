import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Redirect legacy hash routes (e.g. #/researcher) to clean BrowserRouter paths
const redirectLegacyHash = () => {
  if (window.location.hash.startsWith('#/')) {
    const cleanPath = window.location.hash.slice(1);
    window.history.replaceState(null, '', cleanPath);
  }
};

redirectLegacyHash();
window.addEventListener('hashchange', redirectLegacyHash);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
