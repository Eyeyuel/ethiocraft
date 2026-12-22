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

import App from './App.tsx';
import { ThemedToaster } from './components/ThemedToaster.tsx';
import './index.css';
import { AuthProvider } from './hooks/useAuth.tsx';
import { CartProvider } from './hooks/useCart.tsx';
import { OrdersProvider } from './hooks/useOrders.tsx';
import { ScanHistoryProvider } from './hooks/useScanHistory.tsx';
import { SellerStoreProvider } from './hooks/useSellerStore.tsx';
import { LanguageProvider } from './i18n/LanguageContext.tsx';
import { ThemeProvider } from './theme/ThemeContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <SellerStoreProvider>
            <OrdersProvider>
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
            </OrdersProvider>
          </SellerStoreProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
