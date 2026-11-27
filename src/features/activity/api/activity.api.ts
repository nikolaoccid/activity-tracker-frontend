import {
  type Activity,
  type ActivityActivityStatusEnum,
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
  status?: ActivityActivityStatusEnum;
  schoolYearId?: number;
  /** When set, the backend leaves out activities this enrollment already attends. */
  studentOnSchoolYearId?: number;
}

export const getActivity = (id: number) => request<Activity>(client.activity.activityControllerFindOne(id.toString()));

export const findActivities = ({ query, status, schoolYearId, studentOnSchoolYearId }: ActivityFilter) =>
  request<Activity[]>(client.activity.activityControllerFindAll(status, query, studentOnSchoolYearId, schoolYearId));

export const createActivity = (activity: CreateActivityDto) =>
  request<Activity>(client.activity.activityControllerCreate(activity));

export const updateActivity = (id: number, activity: UpdateActivityDto) =>
  request<Activity>(client.activity.activityControllerUpdate(id.toString(), activity));

export const deleteActivity = (id: number) => request<void>(client.activity.activityControllerRemove(id.toString()));
