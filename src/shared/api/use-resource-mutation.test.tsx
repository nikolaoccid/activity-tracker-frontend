import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { toastError, toastSuccess } from '../utils/toast.ts';
import { useResourceMutation } from './use-resource-mutation.ts';

vi.mock('../utils/toast.ts', () => ({ toastSuccess: vi.fn(), toastError: vi.fn() }));

const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);

describe('useResourceMutation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('invalidates every given prefix and then toasts success', async () => {
    const invalidate = vi.spyOn(client, 'invalidateQueries');
    const { result } = renderHook(
      () =>
        useResourceMutation({
          mutationFn: async (n: number) => n,
          invalidate: [['a'], ['b']],
          success: 'Operation successful',
        }),
      { wrapper },
    );
    await act(() => result.current.mutateAsync(1));
    expect(invalidate).toHaveBeenCalledWith(['a']);
    expect(invalidate).toHaveBeenCalledWith(['b']);
    expect(toastSuccess).toHaveBeenCalledWith('Operation successful');
  });

  it('chooses the success message from the variables', async () => {
    const { result } = renderHook(
      () =>
        useResourceMutation({
          mutationFn: async (variables: { id?: number }) => variables.id ?? 0,
          invalidate: [],
          success: ({ id }) => (id === undefined ? 'User created successfully' : "User's data updated"),
        }),
      { wrapper },
    );
    await act(() => result.current.mutateAsync({}));
    expect(toastSuccess).toHaveBeenCalledWith('User created successfully');
  });

  it('toasts the default error and does not invalidate when the write fails', async () => {
    const invalidate = vi.spyOn(client, 'invalidateQueries');
    invalidate.mockClear();
    const { result } = renderHook(
      () =>
        useResourceMutation({
          mutationFn: async () => {
            throw new Error('nope');
          },
          invalidate: [['a']],
          success: 'Operation successful',
        }),
      { wrapper },
    );
    await act(() => result.current.mutateAsync(undefined).catch(() => undefined));
    await waitFor(() => expect(toastError).toHaveBeenCalledWith('Error, try again'));
    expect(invalidate).not.toHaveBeenCalled();
    expect(toastSuccess).not.toHaveBeenCalled();
  });
});
