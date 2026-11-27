import { useState } from 'react';

/** Page number and search text of a list; a new search always goes back to page 1. */
export function useListState() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const search = (next: string) => {
    setPage(1);
    setQuery(next);
  };
  return { page, setPage, query, search };
}
