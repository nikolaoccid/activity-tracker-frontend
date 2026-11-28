import { KeyboardEvent, useEffect, useRef } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';

/**
 * Behaviour of a modal sheet: locks the page scroll behind it, moves focus into it and back out on close,
 * closes on Escape (document-wide) and keeps Tab inside. Spread `onKeyDown` on the panel and attach `panel` to it.
 */
export function useSheetBehavior(onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const scrollLock = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // the page behind must not scroll or show through
    panel.current?.focus();
    return () => {
      document.body.style.overflow = scrollLock;
      previouslyFocused?.focus?.();
    };
  }, []);

  // On the document, so Escape also works when focus fell back to the page (tap on plain text, resize).
  useEffect(() => {
    const onEscape = (event: globalThis.KeyboardEvent) => event.key === 'Escape' && close.current();
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || !panel.current) return;
    const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const [first, last] = [items[0], items[items.length - 1]];
    // Tab on the last control wraps to the first, Shift+Tab on the first wraps to the last.
    const [edge, opposite] = event.shiftKey ? [first, last] : [last, first];
    if (document.activeElement !== edge) return;
    event.preventDefault();
    opposite?.focus();
  };

  return { panel, onKeyDown };
}
