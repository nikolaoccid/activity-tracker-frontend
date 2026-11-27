import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '../../../test/render.tsx';
import { Pagination } from './pagination.tsx';

describe('Pagination', () => {
  it('renders one button per page', () => {
    renderWithProviders(<Pagination totalPages={3} currentPage={1} setCurrentPage={() => undefined} />);
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['1', '2', '3']);
  });

  it('reports the clicked page', async () => {
    const setCurrentPage = vi.fn();
    renderWithProviders(<Pagination totalPages={3} currentPage={1} setCurrentPage={setCurrentPage} />);
    await userEvent.click(screen.getByRole('button', { name: '3' }));
    expect(setCurrentPage).toHaveBeenCalledWith(3);
  });
});
