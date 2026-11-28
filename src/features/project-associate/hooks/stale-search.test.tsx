import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getProjectAssociates } from '../api/project-associate.api.ts';
import { useProjectAssociates } from './use-project-associates.ts';

vi.mock('../api/project-associate.api.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/project-associate.api.ts')>()),
  getProjectAssociates: vi.fn(),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

describe('list searches and stale responses', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('shows the answer to the latest query even if an older one finishes last', async () => {
    const resolvers: Record<string, (value: unknown) => void> = {};
    vi.mocked(getProjectAssociates).mockImplementation(
      (_page, query) => new Promise((resolve) => (resolvers[query] = resolve)) as never,
    );
    const { result, rerender } = renderHook(({ q }) => useProjectAssociates(1, q), {
      wrapper,
      initialProps: { q: 'a' },
    });
    rerender({ q: 'ab' });
    await waitFor(() => expect(resolvers.ab).toBeDefined());
    resolvers.ab({ items: ['for ab'] });
    await waitFor(() => expect(result.current.data).toEqual({ items: ['for ab'] }));
    resolvers.a({ items: ['for a'] });
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(result.current.data).toEqual({ items: ['for ab'] });
  });

  it('cancels the request a newer search made obsolete', async () => {
    const signals: Record<string, AbortSignal | undefined> = {};
    vi.mocked(getProjectAssociates).mockImplementation((_page, query, signal) => {
      signals[query] = signal;
      return new Promise(() => undefined) as never;
    });
    const { rerender } = renderHook(({ q }) => useProjectAssociates(1, q), { wrapper, initialProps: { q: 'a' } });
    await waitFor(() => expect(signals.a).toBeDefined());
    rerender({ q: 'ab' });
    await waitFor(() => expect(signals.a?.aborted).toBe(true));
  });
});
