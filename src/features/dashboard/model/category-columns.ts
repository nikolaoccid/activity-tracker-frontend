import { TFunction } from 'i18next';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';

type Category = ProjectAssociatesStatisticsResponse;

export interface CategoryColumn {
  label: (t: TFunction) => string;
  value: (category: Category) => number;
}

const associates: CategoryColumn = {
  label: (t) => t('Associates in category'),
  value: (c) => c.totalAssociatesPerCategory,
};
const freeActivities: CategoryColumn = { label: (t) => t('Free activities'), value: (c) => c.totalFreeActivities };
const paidActivities: CategoryColumn = { label: (t) => t('Paid activities'), value: (c) => c.totalPaidActivities };
const usersFree: CategoryColumn = {
  label: (t) => t('Users on free activities'),
  value: (c) => c.usersAttendingFreeActivities,
};
const usersPaid: CategoryColumn = {
  label: (t) => t('Users on paid activities'),
  value: (c) => c.usersAttendingPaidActivities,
};

/** The statistics per category shown on the dashboard's associates tab. */
export const associatesTabColumns: CategoryColumn[] = [
  associates,
  freeActivities,
  paidActivities,
  { label: (t) => t('Total users'), value: (c) => c.totalUsersPerCategory },
  usersFree,
  usersPaid,
];

/** The two columns of the dashboard overview. */
export const overviewColumns: CategoryColumn[] = [
  associates,
  { label: (t) => t('Users in category'), value: (c) => c.totalUsersPerCategory },
];

/** The legacy statistics page: no total-users column. */
export const legacyColumns: CategoryColumn[] = [associates, freeActivities, paidActivities, usersFree, usersPaid];
