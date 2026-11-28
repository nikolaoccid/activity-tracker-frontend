import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Sheet } from './sheet.tsx';

const open = (onClose = vi.fn()) =>
  render(
    <Sheet titleId="t" header={<h2 id="t">Edit user</h2>} onClose={onClose}>
      <input aria-label="Name" />
      <button type="button">Save</button>
    </Sheet>,
  );

describe('Sheet', () => {
  it('is a modal dialog named by its title', () => {
    open();
    expect(screen.getByRole('dialog', { name: 'Edit user' })).toHaveAttribute('aria-modal', 'true');
  });

  it('closes with the close button, Escape and a click on the backdrop', async () => {
    const onClose = vi.fn();
    open(onClose);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await userEvent.keyboard('{Escape}');
    await userEvent.click(screen.getByRole('dialog').parentElement as HTMLElement);
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('closes on Escape when focus fell back to the page', async () => {
    const onClose = vi.fn();
    open(onClose);
    (document.activeElement as HTMLElement).blur();
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('keeps the page behind from scrolling while open and restores it after', () => {
    document.body.style.overflow = 'auto';
    const { unmount } = open();
    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('auto');
  });

  it('keeps Tab inside the sheet', async () => {
    open();
    const close = screen.getByRole('button', { name: 'Close' });
    const save = screen.getByRole('button', { name: 'Save' });
    save.focus();
    await userEvent.tab();
    expect(close).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(save).toHaveFocus();
  });

  it('scrolls its body and nothing else', () => {
    open();
    expect(screen.getByRole('textbox', { name: 'Name' }).closest('[data-sheet-body]')).toHaveStyle({
      overflowY: 'auto',
    });
  });
});
