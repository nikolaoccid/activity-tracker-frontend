import { useEffect } from 'react';

/**
 * Scrolls to the top whenever `key` changes. The effect body has braces on purpose: an effect must return nothing or
 * a cleanup function, and `window.scrollTo` is not guaranteed to return nothing (some browsers and extensions patch it).
 */
export function useScrollToTop(key: unknown) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [key]);
}
