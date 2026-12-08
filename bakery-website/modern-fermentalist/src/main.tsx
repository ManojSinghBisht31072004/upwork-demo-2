import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { flushSheetsQueue } from './services/sheetsSync';

// Retry any submissions that could not reach Google Sheets earlier.
void flushSheetsQueue();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
