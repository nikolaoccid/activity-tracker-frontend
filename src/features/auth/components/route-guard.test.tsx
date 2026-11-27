import { screen, waitFor } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { api } from '../../../shared/api';
import { renderWithProviders } from '../../../test/render.tsx';
import { RouteGuard } from './route-guard.tsx';

vi.mock('../../../shared/api/index.ts', () => ({ api: { getAuthenticatedUser: vi.fn() } }));

function App() {
  return (
    <RouteGuard publicRoutes={['/login']} redirectTo="/login">
      <Routes>
        <Route path="/login" element={<p>login screen</p>} />
        <Route path="/secret" element={<p>secret screen</p>} />
      </Routes>
    </RouteGuard>
  );
}

describe('RouteGuard', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('redirects an anonymous visitor from a private route to the redirect target', async () => {
    vi.mocked(api.getAuthenticatedUser).mockRejectedValue(new Error('401'));
    renderWithProviders(<App />, '/secret');
    await waitFor(() => expect(screen.getByText('login screen')).toBeInTheDocument());
  });

  it('lets a signed-in user through', async () => {
    vi.mocked(api.getAuthenticatedUser).mockResolvedValue({ id: 1 } as never);
    renderWithProviders(<App />, '/secret');
    await waitFor(() => expect(screen.getByText('secret screen')).toBeInTheDocument());
  });

  it('always shows public routes', async () => {
    vi.mocked(api.getAuthenticatedUser).mockRejectedValue(new Error('401'));
    renderWithProviders(<App />, '/login');
    await waitFor(() => expect(screen.getByText('login screen')).toBeInTheDocument());
  });
});
