import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { LanguageProvider } from '@/context/LanguageContext';
import { PreferencesProvider } from '@/context/PreferencesContext';
import { AuthProvider } from '@/context/AuthContext';
import { LanguageGate } from '@/components/layout/LanguageWelcome';
import '@/styles/index.css';
import { enforcePasswordOnReturn, reloadWhenLocked } from '@/lib/relock';

registerSW({ immediate: true });
enforcePasswordOnReturn();
reloadWhenLocked();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PreferencesProvider>
      <LanguageProvider>
        <LanguageGate>
          <AuthProvider>
            <App />
          </AuthProvider>
        </LanguageGate>
      </LanguageProvider>
    </PreferencesProvider>
  </StrictMode>,
);
