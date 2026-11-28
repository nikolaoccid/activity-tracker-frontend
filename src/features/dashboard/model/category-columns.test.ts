import { describe, expect, it } from 'vitest';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { associatesTabColumns, legacyColumns, overviewColumns } from './category-columns.ts';

const t = ((key: string) => key) as never;
const category = {
  categoryName: 'Judo',
  totalAssociatesPerCategory: 2,
  totalFreeActivities: 3,
  totalPaidActivities: 4,
  totalUsersPerCategory: 5,
  usersAttendingFreeActivities: 6,
  usersAttendingPaidActivities: 7,
} as ProjectAssociatesStatisticsResponse;

describe('category columns', () => {
  it('read the right statistic for each label', () => {
    expect(associatesTabColumns.map((c) => [c.label(t), c.value(category)])).toEqual([
      ['Associates in category', 2],
      ['Free activities', 3],
      ['Paid activities', 4],
      ['Total users', 5],
      ['Users on free activities', 6],
      ['Users on paid activities', 7],
    ]);
  });

  it('give the overview two columns and the legacy page five', () => {
    expect(overviewColumns.map((c) => c.label(t))).toEqual(['Associates in category', 'Users in category']);
    expect(legacyColumns).toHaveLength(5);
  });
});
