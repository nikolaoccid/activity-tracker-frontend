import { describe, expect, it } from 'vitest';

import { ProjectAssociatesStatisticsResponse, ProjectUserStatisticsResponse } from '../../../shared/api';
import { associatesTabWidgets, overviewWidgets, usersTabWidgets } from './widgets.ts';

const t = ((key: string) => key) as never;
const users = {
  estimatedProjectValue: 100,
  realProjectCosts: 80,
  associatesTotalActivities: 9,
  totalUsers: 56,
  activeUsers: 50,
  totalActivities: 30,
  activeActivities: 25,
  associatesActiveActivities: 7,
  associatesInactiveActivities: 2,
} as ProjectUserStatisticsResponse;
const associates = [{ totalAssociates: 12 }] as ProjectAssociatesStatisticsResponse[];

describe('dashboard widgets', () => {
  it('list nothing until their figures have loaded', () => {
    expect(overviewWidgets({ t })).toEqual([]);
    expect(usersTabWidgets({ t })).toEqual([]);
    expect(associatesTabWidgets({ t })).toEqual([]);
  });

  it('show money figures in euro on the overview, in a fixed order', () => {
    const widgets = overviewWidgets({ t, users, associates });
    expect(widgets.map((w) => w.title)).toEqual([
      'Estimated project value',
      'Real project costs',
      'Total project associates',
      'Total activities',
      'Total users',
    ]);
    expect(widgets.filter((w) => w.euro).map((w) => w.value)).toEqual([100, 80]);
  });

  it('show the user figures on the users tab', () => {
    expect(usersTabWidgets({ t, users }).map((w) => w.value)).toEqual([56, 50, 30, 25]);
  });

  it('show associate counts before activity counts on the associates tab', () => {
    expect(associatesTabWidgets({ t, users, associates }).map((w) => w.value)).toEqual([12, 9, 7, 2]);
  });

  it('can show some cards while others are still loading', () => {
    expect(overviewWidgets({ t, associates }).map((w) => w.title)).toEqual(['Total project associates']);
  });
});
