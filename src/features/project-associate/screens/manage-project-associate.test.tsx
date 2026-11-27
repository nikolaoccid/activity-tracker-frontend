import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError } from '../../../shared/api';
import { renderWithProviders } from '../../../test/render.tsx';
import { getCategoryOptions } from '../../category/api/category.api.ts';
import { createProjectAssociate } from '../api/project-associate.api.ts';
import { ManageProjectAssociate } from './manage-project-associate.tsx';

vi.mock('../api/project-associate.api.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/project-associate.api.ts')>()),
  createProjectAssociate: vi.fn(),
}));
vi.mock('../../category/api/category.api.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../category/api/category.api.ts')>()),
  getCategoryOptions: vi.fn(),
}));

function open() {
  renderWithProviders(
    <Routes>
      <Route path="/:startYear/project-associates/new" element={<ManageProjectAssociate />} />
    </Routes>,
    '/2025/project-associates/new',
  );
}

async function fillValid() {
  await userEvent.type(await screen.findByLabelText('Club name'), 'Club');
  await userEvent.type(screen.getByLabelText('Email'), 'club@example.com');
  await userEvent.type(screen.getByLabelText('Phone number'), '091');
  await userEvent.type(screen.getByLabelText('Contact person'), 'Ana');
  await userEvent.type(screen.getByLabelText('Address'), 'Ilica 1');
  await userEvent.type(screen.getByLabelText('City'), 'Zagreb');
  await userEvent.selectOptions(screen.getByLabelText('Category'), '3');
}

describe('ManageProjectAssociate', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(getCategoryOptions).mockResolvedValue([{ id: 3, categoryName: 'Judo' }] as never);
  });

  it('renders every field of the form', async () => {
    open();
    for (const label of [
      'Club name',
      'Email',
      'Phone number',
      'Contact person',
      'Address',
      'City',
      'Status',
      'Category',
    ]) {
      expect(await screen.findByLabelText(label)).toBeInTheDocument();
    }
  });

  it('shows validation errors next to the fields and does not submit', async () => {
    open();
    await userEvent.click(await screen.findByRole('button', { name: 'Confirm' }));
    expect(await screen.findAllByRole('alert')).not.toHaveLength(0);
    expect(screen.getByLabelText('Club name')).toHaveAccessibleDescription('Club name is required');
    expect(createProjectAssociate).not.toHaveBeenCalled();
  });

  it('puts a server error next to its field and keeps what the user typed', async () => {
    vi.mocked(createProjectAssociate).mockRejectedValue(new ApiError('validation', ['email must be an email'], 400));
    open();
    await fillValid();
    await userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    await waitFor(() => expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('email must be an email'));
    expect(screen.getByLabelText('Club name')).toHaveValue('Club');
    expect(screen.getByLabelText('City')).toHaveValue('Zagreb');
  });
});
