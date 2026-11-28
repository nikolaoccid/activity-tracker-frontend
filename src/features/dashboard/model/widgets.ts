import { TFunction } from 'i18next';

import { ProjectAssociatesStatisticsResponse, ProjectUserStatisticsResponse } from '../../../shared/api';

export interface WidgetSpec {
  type: 'Users' | 'Associate' | 'Activity' | 'Value' | 'Value2';
  title: string;
  value: number;
  euro?: boolean;
}

interface Sources {
  t: TFunction;
  users?: ProjectUserStatisticsResponse;
  associates?: ProjectAssociatesStatisticsResponse[];
}

/** A widget is listed only once the figures it shows have loaded. */
const when = <T>(source: T | undefined, build: (source: T) => WidgetSpec[]): WidgetSpec[] =>
  source === undefined ? [] : build(source);

/** The cards on top of the dashboard overview. */
export function overviewWidgets({ t, users, associates }: Sources): WidgetSpec[] {
  return [
    ...when(users, (u) => [
      { type: 'Value', title: t('Estimated project value'), value: u.estimatedProjectValue, euro: true },
      { type: 'Value2', title: t('Real project costs'), value: u.realProjectCosts, euro: true },
    ]),
    ...when(associates, (a) => [
      { type: 'Associate', title: t('Total project associates'), value: a[0]?.totalAssociates },
    ]),
    ...when(users, (u) => [
      { type: 'Activity', title: t('Total activities'), value: u.associatesTotalActivities },
      { type: 'Users', title: t('Total users'), value: u.totalUsers },
    ]),
  ];
}

/** The cards on the users tab. */
export function usersTabWidgets({ t, users }: Sources): WidgetSpec[] {
  return when(users, (u) => [
    { type: 'Users', title: t('Total users'), value: u.totalUsers },
    { type: 'Activity', title: t('Active users'), value: u.activeUsers },
    { type: 'Value', title: t('Total user activities'), value: u.totalActivities },
    { type: 'Associate', title: t('Enrolled activities'), value: u.activeActivities },
  ]);
}

/** The cards on the associates tab. */
export function associatesTabWidgets({ t, users, associates }: Sources): WidgetSpec[] {
  return [
    ...when(associates, (a) => [{ type: 'Value', title: t('Total project associates'), value: a[0]?.totalAssociates }]),
    ...when(users, (u) => [
      { type: 'Activity', title: t('Total associates activities'), value: u.associatesTotalActivities },
      { type: 'Users', title: t('Active activities'), value: u.associatesActiveActivities },
      { type: 'Associate', title: t('Inactive activities'), value: u.associatesInactiveActivities },
    ]),
  ];
}
