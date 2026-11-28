import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Open/closed state of the phone menu. It closes on navigation, on Escape and on a tap outside `container`.
 * Attach `container` to the element that holds both the button and the panel.
 */
export function useCollapsibleMenu() {
  const [isOpen, setOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const close = (event: Event) => {
      const escaped = event instanceof KeyboardEvent && event.key === 'Escape';
      const outside = !(event instanceof KeyboardEvent) && !container.current?.contains(event.target as Node);
      if (escaped || outside) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [isOpen]);

  return { isOpen, toggle: () => setOpen((open) => !open), container };
}
