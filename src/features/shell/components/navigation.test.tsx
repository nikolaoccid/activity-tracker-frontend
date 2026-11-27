import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SchoolYearResponse } from '../../../shared/api';
import { renderWithProviders } from '../../../test/render.tsx';
import { getSchoolYear } from '../../school-year/api/school-year.api.ts';
import { Navigation } from './navigation.tsx';

vi.mock('../../school-year/api/school-year.api.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../school-year/api/school-year.api.ts')>()),
  getSchoolYear: vi.fn(),
}));

function renderAt(path: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/:startYear/*" element={<Navigation />} />
    </Routes>,
    path,
  );
}

describe('Navigation', () => {
  beforeEach(() => {
    vi.mocked(getSchoolYear).mockResolvedValue({ id: 1, startYear: 2025, endYear: 2026 } as SchoolYearResponse);
  });

  it('is a labelled navigation landmark with real links', async () => {
    renderAt('/2025/dashboard');
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(nav).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: /Users/ })).toHaveAttribute('href', '/2025/users');
  });

  it('marks the section of the current URL as the current page', async () => {
    renderAt('/2025/project-associates/3');
    expect(await screen.findByRole('link', { name: /Associates/ })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /Dashboard/ })).not.toHaveAttribute('aria-current');
  });

  it('shows the selected school year as a section title', async () => {
    renderAt('/2025/dashboard');
    expect(await screen.findByText('2025 / 2026')).toBeInTheDocument();
  });

  it('links the product name to the dashboard of the selected year', async () => {
    renderAt('/2025/users');
    expect(await screen.findByRole('link', { name: 'Activity Tracker' })).toHaveAttribute('href', '/2025/dashboard');
  });

  it('links the product name to the year chooser when no year is selected', () => {
    renderWithProviders(<Navigation />, '/school-year');
    expect(screen.getByRole('link', { name: 'Activity Tracker' })).toHaveAttribute('href', '/school-year');
  });
});
