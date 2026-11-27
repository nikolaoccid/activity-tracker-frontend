import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { ApiError } from '../api';
import { ErrorState } from './error-state.tsx';

describe('ErrorState', () => {
  it('announces a specific message for a network failure', () => {
    render(<ErrorState error={new ApiError('network', [])} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Could not reach the server');
  });

  it('falls back to a generic message for unknown errors', () => {
    render(<ErrorState error={new Error('boom')} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  });

  it('offers a retry only when it can retry', async () => {
    const onRetry = vi.fn();
    const { rerender } = render(<ErrorState error={new ApiError('server', [])} />);
    expect(screen.queryByRole('button')).toBeNull();

    rerender(<ErrorState error={new ApiError('server', [])} onRetry={onRetry} />);
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });
});
