import './app.css';

import { Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ClimbingBoxLoader } from 'react-spinners';

import { RouteGuard } from '../features/auth';
import { ErrorBoundary } from '../shared/ui/error-boundary.tsx';
import { Spinner } from '../shared/ui/spinner.tsx';
import { colors } from '../shared/ui/theme.ts';
import { Providers } from './providers.tsx';
import { appRoutes, publicPaths } from './routes.tsx';

function AppRoutes() {
  const { pathname } = useLocation();
  return (
    <RouteGuard publicRoutes={publicPaths} redirectTo="/logout">
      <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={<Spinner SpinnerComponent={ClimbingBoxLoader} color={colors.blue500} />}>
          <Routes>
            {appRoutes.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </RouteGuard>
  );
}

export function App() {
  return (
    <Providers>
      <AppRoutes />
    </Providers>
  );
}
