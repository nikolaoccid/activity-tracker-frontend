import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MdEdit } from 'react-icons/md';
import { describe, expect, it, vi } from 'vitest';

import { IconButton } from './icon-button.tsx';

describe('IconButton', () => {
  it('is a labelled button that fires onClick', async () => {
    const onClick = vi.fn();
    render(<IconButton icon={MdEdit} label="Edit" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('can be activated from the keyboard', async () => {
    const onClick = vi.fn();
    render(<IconButton icon={MdEdit} label="Edit" onClick={onClick} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
  });
});
