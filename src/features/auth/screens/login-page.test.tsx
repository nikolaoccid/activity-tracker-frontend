import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError, readSession } from '../../../shared/api';
import { renderWithProviders } from '../../../test/render.tsx';
import { login } from '../api/auth.api.ts';
import { LoginPage } from './login-page.tsx';

vi.mock('../api/auth.api.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/auth.api.ts')>()),
  login: vi.fn(),
}));

describe('LoginPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('keeps the button disabled until both fields are filled', async () => {
    renderWithProviders(<LoginPage />);
    const button = screen.getByRole('button', { name: 'Log in' });
    expect(button).toBeDisabled();
    await userEvent.type(screen.getByPlaceholderText('Email'), 'a@b.hr');
    expect(button).toBeDisabled();
    await userEvent.type(screen.getByPlaceholderText('Password'), 'secret');
    expect(button).toBeEnabled();
  });

  it('stores the token on success', async () => {
    vi.mocked(login).mockResolvedValue({ token: 'jwt' } as never);
    renderWithProviders(<LoginPage />);
    await userEvent.type(screen.getByPlaceholderText('Email'), 'a@b.hr');
    await userEvent.type(screen.getByPlaceholderText('Password'), 'secret');
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    await waitFor(() => expect(readSession()?.token).toBe('jwt'));
  });

  it('shows the backend error message on failure', async () => {
    vi.mocked(login).mockRejectedValue(new ApiError('unauthorized', ['Bad credentials'], 401));
    renderWithProviders(<LoginPage />);
    await userEvent.type(screen.getByPlaceholderText('Email'), 'a@b.hr');
    await userEvent.type(screen.getByPlaceholderText('Password'), 'nope');
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    expect(await screen.findByText('Bad credentials')).toBeInTheDocument();
  });
});
