import { describe, expect, it } from 'vitest';

import { ProjectUserWithEnrolmentsResponse } from '../../../shared/api';
import { colors } from '../../../shared/ui/theme.ts';
import { UserListItem } from '../api/project-user.api.ts';
import { enrollmentStatus, statusColor } from './user-status.ts';

const user = (overrides: Partial<ProjectUserWithEnrolmentsResponse> & { schoolYearStatus?: string }) =>
  ({ id: 1, ...overrides }) as UserListItem;

describe('enrollmentStatus', () => {
  it('prefers the status carried by an "enrolled" list row', () => {
    expect(enrollmentStatus(user({ schoolYearStatus: 'active' }), 5)).toBe('active');
  });

  it('finds the enrollment of the selected school year in a plain list row', () => {
    const row = user({
      studentOnSchoolYear: [
        { schoolYearId: 4, status: 'active' },
        { schoolYearId: 5, status: 'inactive' },
      ] as ProjectUserWithEnrolmentsResponse['studentOnSchoolYear'],
    });
    expect(enrollmentStatus(row, 5)).toBe('inactive');
  });

  it('is null when the user was never enrolled that year', () => {
    expect(enrollmentStatus(user({ studentOnSchoolYear: [] }), 5)).toBeNull();
    expect(enrollmentStatus(user({ studentOnSchoolYear: [] }), 5)).toBeNull();
  });
});

describe('statusColor', () => {
  it.each([
    ['active', colors.dotGreen],
    ['inactive', colors.dotRed],
    ['pending', '#00193f'],
    [null, '#00193f'],
  ] as const)('%s is %s', (status, color) => {
    expect(statusColor(status)).toBe(color);
  });
});
