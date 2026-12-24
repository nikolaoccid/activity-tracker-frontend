import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SchoolYearResponse } from '../../../shared/api';
import { renderWithProviders } from '../../../test/render.tsx';
import { getSchoolYear } from '../../school-year/api/school-year.api.ts';
import { UserListItem } from '../api/project-user.api.ts';
import { UsersTable } from './user-table.tsx';

vi.mock('../../school-year/api/school-year.api.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../school-year/api/school-year.api.ts')>()),
  getSchoolYear: vi.fn(),
}));

const users = [
  {
    id: 5,
    childName: 'Ana',
    childSurname: 'Horvat',
    guardianName: 'Ivan',
    guardianSurname: 'Horvat',
    dateOfBirth: '2015-03-02T00:00:00Z',
    schoolYearStatus: 'active',
  },
] as UserListItem[];

function Location() {
  return <p data-testid="location">{useLocation().pathname}</p>;
}

function renderTable() {
  return renderWithProviders(
    <Routes>
      <Route
        path="/:startYear/users"
        element={
          <>
            <UsersTable users={users} />
            <Location />
          </>
        }
      />
      <Route path="*" element={<Location />} />
    </Routes>,
    '/2025/users',
  );
}

describe('UsersTable', () => {
  beforeEach(() => {
    vi.mocked(getSchoolYear).mockResolvedValue({ id: 1, startYear: 2025, endYear: 2026 } as SchoolYearResponse);
  });

  it('shows the child, the guardian and the formatted birth date', async () => {
    renderTable();
    expect(await screen.findByText('Ana Horvat')).toBeInTheDocument();
    expect(screen.getByText('Ivan Horvat')).toBeInTheDocument();
    expect(screen.getByText('02.03.2015')).toBeInTheDocument();
  });

  it('links the child name to the user profile of the selected school year', async () => {
    renderTable();
    await userEvent.click(await screen.findByRole('link', { name: 'Ana Horvat' }));
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/2025/users/5'));
  });

  it('opens the edit form from the labelled edit button', async () => {
    renderTable();
    await userEvent.click(await screen.findByRole('button', { name: 'Edit' }));
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/2025/users/5/edit'));
  });
});
