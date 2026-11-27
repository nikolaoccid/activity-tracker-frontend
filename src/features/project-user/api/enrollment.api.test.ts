import { beforeEach, describe, expect, it, vi } from 'vitest';

import { client } from '../../../shared/api';
import { getEnrollment } from './enrollment.api.ts';

vi.mock('../../../shared/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../shared/api')>()),
  client: { studentOnSchoolYear: { studentOnSchoolYearControllerFindAll: vi.fn() } },
}));

const respondWith = (data: unknown) =>
  vi.mocked(client.studentOnSchoolYear.studentOnSchoolYearControllerFindAll).mockResolvedValue({ data } as never);

describe('getEnrollment', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('returns the enrollment the backend found', async () => {
    respondWith({ id: 7, status: 'active' });
    await expect(getEnrollment(1, 2)).resolves.toEqual({ id: 7, status: 'active' });
  });

  it('turns the backend\'s empty body for "not enrolled" into null', async () => {
    respondWith('');
    await expect(getEnrollment(1, 2)).resolves.toBeNull();
  });

  it('asks for the user and the school year', async () => {
    respondWith('');
    await getEnrollment(10, 20);
    expect(client.studentOnSchoolYear.studentOnSchoolYearControllerFindAll).toHaveBeenCalledWith(
      undefined,
      undefined,
      10,
      20,
    );
  });
});
