import { useCallback, useEffect, useRef, useState } from 'react';

/** Quiet time after the last keystroke before the search runs. */
export const SEARCH_DEBOUNCE_MS = 300;

/**
 * Text of a search box and the debounced calls to `onSearch`: trimmed text 300 ms after typing stops,
 * and at once with '' when the text is emptied (an empty box always means "no filter").
 * `reset` empties the box without searching; a pending search is dropped on unmount.
 */
export function useDebouncedSearch(onSearch: (query: string) => void) {
  const [text, setText] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (value: string) => {
    setText(value);
    clearTimeout(timer.current);
    if (value.trim() === '') return onSearchRef.current('');
    timer.current = setTimeout(() => onSearchRef.current(value.trim()), SEARCH_DEBOUNCE_MS);
  };

  const reset = useCallback(() => {
    clearTimeout(timer.current);
    setText('');
  }, []);

  return { text, change, reset };
}
