import { UseQueryResult } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useListScreen } from './use-list-screen.ts';

const result = (data?: { items: string[]; meta: object }) =>
  ({ data, error: null, refetch: vi.fn() }) as unknown as UseQueryResult<never>;

describe('useListScreen', () => {
  it('asks for page 1 with no search at first and lists nothing until data arrives', () => {
    const useQueryFor = vi.fn(() => result());
    const { result: hook } = renderHook(() => useListScreen(useQueryFor as never));
    expect(useQueryFor).toHaveBeenLastCalledWith(1, '');
    expect(hook.current.items).toEqual([]);
    expect(hook.current.list.totalItems).toBeUndefined();
  });

  it('exposes the items and counts of the loaded page', () => {
    const data = { items: ['a', 'b'], meta: { totalItems: 12, totalPages: 2 } };
    const { result: hook } = renderHook(() => useListScreen((() => result(data)) as never));
    expect(hook.current.items).toEqual(['a', 'b']);
    expect(hook.current.list).toMatchObject({ totalItems: 12, totalPages: 2, currentPage: 1 });
  });

  it('goes back to page 1 when the search text changes', () => {
    const useQueryFor = vi.fn(() => result());
    const { result: hook } = renderHook(() => useListScreen(useQueryFor as never));
    act(() => hook.current.list.onPageChange(3));
    expect(useQueryFor).toHaveBeenLastCalledWith(3, '');
    act(() => hook.current.search('judo'));
    expect(useQueryFor).toHaveBeenLastCalledWith(1, 'judo');
  });
});
