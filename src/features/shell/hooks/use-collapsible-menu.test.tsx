import { act, renderHook } from '@testing-library/react';
import { ReactNode } from 'react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { useCollapsibleMenu } from './use-collapsible-menu.ts';

const wrapper = ({ children }: { children: ReactNode }) => <MemoryRouter>{children}</MemoryRouter>;

describe('useCollapsibleMenu', () => {
  it('toggles open and closed', () => {
    const { result } = renderHook(() => useCollapsibleMenu(), { wrapper });
    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
  });

  it('closes on Escape', () => {
    const { result } = renderHook(() => useCollapsibleMenu(), { wrapper });
    act(() => result.current.toggle());
    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    });
    expect(result.current.isOpen).toBe(false);
  });

  it('closes on a tap outside the container but not inside it', () => {
    const { result } = renderHook(() => useCollapsibleMenu(), { wrapper });
    const inside = document.createElement('nav');
    (result.current.container as { current: HTMLElement | null }).current = inside;
    document.body.append(inside);
    act(() => result.current.toggle());
    act(() => {
      inside.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    });
    expect(result.current.isOpen).toBe(true);
    act(() => {
      document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    });
    expect(result.current.isOpen).toBe(false);
    inside.remove();
  });

  it('closes when the route changes', () => {
    const { result } = renderHook(() => ({ menu: useCollapsibleMenu(), navigate: useNavigate() }), { wrapper });
    act(() => result.current.menu.toggle());
    expect(result.current.menu.isOpen).toBe(true);
    act(() => result.current.navigate('/elsewhere'));
    expect(result.current.menu.isOpen).toBe(false);
  });
});
