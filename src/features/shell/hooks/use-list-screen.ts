import { UseQueryResult } from '@tanstack/react-query';

import { PageMeta } from '../../../shared/api';
import { useListState } from './use-list-state.ts';

interface ListPage<Item> {
  items: Item[];
  meta: PageMeta;
}

/**
 * State and data of a paginated, searchable list: page and search text, the query for them, and the props
 * `ListScreen` needs (`list`). `useQueryFor` is called on every render with the current page and search text.
 */
export function useListScreen<Item>(useQueryFor: (page: number, query: string) => UseQueryResult<ListPage<Item>>) {
  const { page, setPage, query, search } = useListState();
  const result = useQueryFor(page, query);
  return {
    items: result.data?.items ?? [],
    searchText: query,
    search,
    list: {
      onSearch: search,
      totalItems: result.data?.meta.totalItems,
      totalPages: result.data?.meta.totalPages,
      currentPage: page,
      onPageChange: setPage,
      query: result,
    },
  };
}
