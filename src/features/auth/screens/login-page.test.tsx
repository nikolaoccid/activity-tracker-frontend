import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { api } from '../../../shared/api';
import { renderWithProviders } from '../../../test/render.tsx';
import LoginPage from './login-page.tsx';

vi.mock('../../../shared/api/index.ts', () => ({ api: { login: vi.fn() } }));
vi.mock('../../../shared/api/api.ts', () => ({ persistToken: (t: string) => localStorage.setItem('token', t) }));

describe('LoginPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('keeps the button disabled until both fields are filled', async () => {
    renderWithProviders(<LoginPage />);
    const button = screen.getByRole('button', { name: 'Login' });
    expect(button).toBeDisabled();
    await userEvent.type(screen.getByPlaceholderText('Email'), 'a@b.hr');
    expect(button).toBeDisabled();
    await userEvent.type(screen.getByPlaceholderText('Password'), 'secret');
    expect(button).toBeEnabled();
  });

  it('stores the token on success', async () => {
    vi.mocked(api.login).mockResolvedValue({ token: 'jwt' } as never);
    renderWithProviders(<LoginPage />);
    await userEvent.type(screen.getByPlaceholderText('Email'), 'a@b.hr');
    await userEvent.type(screen.getByPlaceholderText('Password'), 'secret');
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));
    await waitFor(() => expect(localStorage.getItem('token')).toBe('jwt'));
  });

  it('shows the backend error message on failure', async () => {
    vi.mocked(api.login).mockRejectedValue({ response: { data: { message: 'Bad credentials' } } });
    renderWithProviders(<LoginPage />);
    await userEvent.type(screen.getByPlaceholderText('Email'), 'a@b.hr');
    await userEvent.type(screen.getByPlaceholderText('Password'), 'nope');
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));
    expect(await screen.findByText('Bad credentials')).toBeInTheDocument();
  });
});
