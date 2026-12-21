import '@fontsource-variable/fraunces';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/noto-sans-ethiopic/400.css';
import '@fontsource/noto-sans-ethiopic/500.css';
import '@fontsource/noto-sans-ethiopic/600.css';
import '@fontsource/noto-sans-ethiopic/700.css';

import * as Tooltip from '@radix-ui/react-tooltip';
import { MotionConfig } from 'motion/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';

import App from './App.tsx';
import './index.css';
import { CartProvider } from './hooks/useCart.tsx';
import { ScanHistoryProvider } from './hooks/useScanHistory.tsx';
import { LanguageProvider } from './i18n/LanguageContext.tsx';
import { ThemeProvider, useTheme } from './theme/ThemeContext.tsx';

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster theme={resolvedTheme} position="bottom-right" richColors closeButton />
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <CartProvider>
          <ScanHistoryProvider>
            <MotionConfig reducedMotion="user">
              <Tooltip.Provider delayDuration={250}>
                <BrowserRouter>
                  <App />
                  <ThemedToaster />
                </BrowserRouter>
              </Tooltip.Provider>
            </MotionConfig>
          </ScanHistoryProvider>
        </CartProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
