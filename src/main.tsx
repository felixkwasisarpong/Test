import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router';
import App from './App';
import { photoCredits } from './platform/site';
import './index.css';

// The platform serves previews under a path; the published site lives at the root.
const base = document.querySelector('meta[name="appsolvo-base"]')?.getAttribute('content') ?? '/';

// Photo licences that ask for a credit: if the page does not show them
// (an element with data-photo-credits), a plain line is added at the end.
function PhotoCreditsFallback() {
  const { pathname } = useLocation();
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    setMissing(photoCredits.length > 0 && !document.querySelector('[data-photo-credits]'));
  }, [pathname]);
  return missing ? (
    <p style={{ padding: '12px 24px', fontSize: 12, opacity: 0.7, textAlign: 'center' }}>
      Photos: {photoCredits.join(' · ')}
    </p>
  ) : null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={base === '/' ? undefined : base.endsWith('/') ? base.slice(0, -1) : base}>
      <App />
      <PhotoCreditsFallback />
    </BrowserRouter>
  </StrictMode>,
);
