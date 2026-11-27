import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError, Paginated, SchoolYear } from '../../../shared/api';
import { renderWithProviders } from '../../../test/render.tsx';
import { getSchoolYears } from '../api/school-year.api.ts';
import { ChooseSchoolYear } from './choose-school-year.tsx';

vi.mock('../api/school-year.api.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/school-year.api.ts')>()),
  getSchoolYears: vi.fn(),
}));

const page = (years: number[]) =>
  ({
    items: years.map((startYear, id) => ({ id, startYear, endYear: startYear + 1 })),
    meta: { totalItems: years.length, itemCount: years.length, itemsPerPage: 10, totalPages: 1, currentPage: 1 },
  }) as Paginated<SchoolYear>;

function screenAt() {
  return renderWithProviders(
    <Routes>
      <Route path="/school-year" element={<ChooseSchoolYear />} />
      <Route path="/school-year/new" element={<p>create a year</p>} />
    </Routes>,
    '/school-year',
  );
}

describe('ChooseSchoolYear', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('lists the available school years', async () => {
    vi.mocked(getSchoolYears).mockResolvedValue(page([2024, 2025]));
    screenAt();
    expect(await screen.findByText('2025 / 2026')).toBeInTheDocument();
    expect(screen.getByText('2024 / 2025')).toBeInTheDocument();
  });

  it('sends a brand new installation to the create screen', async () => {
    vi.mocked(getSchoolYears).mockResolvedValue(page([]));
    screenAt();
    expect(await screen.findByText('create a year')).toBeInTheDocument();
  });

  it('shows an error with retry instead of the create screen when loading fails', async () => {
    vi.mocked(getSchoolYears)
      .mockRejectedValueOnce(new ApiError('network', []))
      .mockResolvedValue(page([2025]));
    screenAt();
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach the server');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('2025 / 2026')).toBeInTheDocument();
  });
});
