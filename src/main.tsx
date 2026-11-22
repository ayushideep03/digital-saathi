import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { LanguageProvider } from '@/context/LanguageContext';
import { PreferencesProvider } from '@/context/PreferencesContext';
import { AuthProvider } from '@/context/AuthContext';
import '@/styles/index.css';

registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PreferencesProvider>
      <LanguageProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </LanguageProvider>
    </PreferencesProvider>
  </StrictMode>,
);
