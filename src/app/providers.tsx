import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { onSessionExpired } from '../shared/api';
import { ErrorBoundary } from '../shared/ui/error-boundary.tsx';
import { LanguagePicker } from '../shared/ui/language-picker.tsx';
import { useScrollToTop } from '../shared/utils/use-scroll-to-top.ts';
import { isFocusFlow } from './focus-flow.ts';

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

function SituationalLanguagePicker() {
  const { pathname } = useLocation();
  // A step starts at the top: otherwise the previous step's scroll position decides where its buttons land.
  useScrollToTop(isFocusFlow(pathname) ? pathname : null);
  return isFocusFlow(pathname) ? null : <LanguagePicker />;
}

export function Providers({ children }: { children: ReactNode }) {
  // The server rejected our token: drop everything cached for that user; the route guard then sends them to sign in.
  useEffect(() => onSessionExpired(() => queryClient.clear()), []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          {children}
          <ToastContainer />
          <SituationalLanguagePicker />
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
