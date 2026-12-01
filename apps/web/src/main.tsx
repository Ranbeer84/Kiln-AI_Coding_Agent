import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { APP_NAME, APP_TAGLINE } from './index';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element #root not found');
}

createRoot(container).render(
  <StrictMode>
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>{APP_NAME}</h1>
      <p>{APP_TAGLINE}</p>
    </main>
  </StrictMode>,
);
