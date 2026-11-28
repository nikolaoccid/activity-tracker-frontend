import {
  type ActivityResponseActivityStatusEnum,
  client,
  type CreateActivityDto,
  queryRoots,
  request,
  type UpdateActivityDto,
} from '../../../shared/api';

export const activityKeys = {
  all: [queryRoots.activity] as const,
  detail: (id: number) => [...activityKeys.all, 'detail', id] as const,
  search: (filter: ActivityFilter) => [...activityKeys.all, 'search', filter] as const,
};

export interface ActivityFilter {
  query?: string;
  status?: ActivityResponseActivityStatusEnum;
  schoolYearId?: number;
  /** When set, the backend leaves out activities this enrollment already attends. */
  studentOnSchoolYearId?: number;
}

export const getActivity = (id: number) => request(client.activity.activityControllerFindOne(id));

export const findActivities = (
  { query, status, schoolYearId, studentOnSchoolYearId }: ActivityFilter,
  signal?: AbortSignal,
) =>
  request(
    client.activity.activityControllerFindAll(100, undefined, query, schoolYearId, studentOnSchoolYearId, status, {
      signal,
    }),
  );

export const createActivity = (activity: CreateActivityDto) =>
  request(client.activity.activityControllerCreate(activity));

export const updateActivity = (id: number, activity: UpdateActivityDto) =>
  request(client.activity.activityControllerUpdate(id, activity));

export const deleteActivity = (id: number) => request(client.activity.activityControllerRemove(id));
