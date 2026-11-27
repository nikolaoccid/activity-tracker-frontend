import {
  client,
  type ProjectAssociatesStatisticsResponse,
  type ProjectUserStatisticsResponse,
  queryRoots,
  request,
} from '../../../shared/api';

export const statisticsKeys = {
  all: [queryRoots.statistics] as const,
  associates: (schoolYearId: number) => [...statisticsKeys.all, 'associates', schoolYearId] as const,
  users: (schoolYearId: number) => [...statisticsKeys.all, 'users', schoolYearId] as const,
};

/** Per-category associate and activity counts for the school year. */
export const getAssociateStatistics = (schoolYearId: number) =>
  request<ProjectAssociatesStatisticsResponse[]>(
    client.statistics.statisticsControllerProjectAssociateStatistics(schoolYearId.toString()),
  );

export const getProjectUserStatistics = (schoolYearId: number) =>
  request<ProjectUserStatisticsResponse>(
    client.statistics.statisticsControllerProjectUsersStatistics(schoolYearId.toString()),
  );
