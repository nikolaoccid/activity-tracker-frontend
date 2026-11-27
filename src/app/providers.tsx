import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { onSessionExpired } from '../shared/api';
import { ErrorBoundary } from '../shared/ui/error-boundary.tsx';
import { LanguagePicker } from '../shared/ui/language-picker.tsx';

/**
 * Global query defaults. HTTP-level retry (idempotent GETs only) lives in the API module, so React Query
 * does not retry on top of it; data stays fresh for 30 s and is not refetched on every window focus.
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, staleTime: 30_000, refetchOnWindowFocus: false },
    mutations: { retry: false },
  },
});

export function Providers({ children }: { children: ReactNode }) {
  // The server rejected our token: drop everything cached for that user; the route guard then sends them to sign in.
  useEffect(() => onSessionExpired(() => queryClient.clear()), []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          {children}
          <ToastContainer />
          <LanguagePicker />
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
