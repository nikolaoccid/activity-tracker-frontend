import './App.css';

import { Route, Routes } from 'react-router-dom';

import { RouteGuard } from '../features/auth';
import { Providers } from './providers.tsx';
import { appRoutes, publicPaths } from './routes.tsx';

export function App() {
  return (
    <Providers>
      <RouteGuard publicRoutes={publicPaths} redirectTo="/logout">
        <Routes>
          {appRoutes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>
      </RouteGuard>
    </Providers>
  );
}
