import { useQuery } from '@tanstack/react-query';

import { categoryKeys, getCategories, getCategory, getCategoryOptions } from '../api/category.api.ts';

export function useCategories(page: number, query: string) {
  return useQuery({
    queryKey: categoryKeys.list(page, query),
    queryFn: ({ signal }) => getCategories(page, query, signal),
    keepPreviousData: true,
  });
}

/** All categories for a select box. */
export function useCategoryOptions() {
  return useQuery({ queryKey: categoryKeys.options(), queryFn: getCategoryOptions });
}

export function useCategory(id: number | undefined) {
  return useQuery({
    queryKey: categoryKeys.detail(id ?? 0),
    queryFn: () => getCategory(id ?? 0),
    enabled: id !== undefined,
  });
}
