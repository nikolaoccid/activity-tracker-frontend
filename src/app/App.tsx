import './App.css';

import { Route, Routes, useLocation } from 'react-router-dom';

import { RouteGuard } from '../features/auth';
import { ErrorBoundary } from '../shared/ui/error-boundary.tsx';
import { Providers } from './providers.tsx';
import { appRoutes, publicPaths } from './routes.tsx';

function AppRoutes() {
  const { pathname } = useLocation();
  return (
    <RouteGuard publicRoutes={publicPaths} redirectTo="/logout">
      <ErrorBoundary resetKey={pathname}>
        <Routes>
          {appRoutes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>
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
