import { client, type Paginated, queryRoots, request, type SchoolYear } from '../../../shared/api';

export const schoolYearKeys = {
  all: [queryRoots.schoolYear] as const,
  lists: () => [...schoolYearKeys.all, 'list'] as const,
  list: (page: number, query: string) => [...schoolYearKeys.lists(), { page, query }] as const,
  detail: (startYear: number) => [...schoolYearKeys.all, 'detail', startYear] as const,
};

export const getSchoolYears = (page: number, query: string) =>
  request<Paginated<SchoolYear>>(client.schoolYear.schoolYearControllerFindAll(undefined, page, query));

export const getSchoolYear = (startYear: number) =>
  request<SchoolYear>(client.schoolYear.schoolYearControllerFindOneByStartYear(startYear.toString()));

/** A school year runs from `startYear` to the next calendar year. */
export const createSchoolYear = (startYear: number) =>
  request<SchoolYear>(client.schoolYear.schoolYearControllerCreate({ startYear, endYear: startYear + 1 }));

export const deleteSchoolYear = (id: number) =>
  request<void>(client.schoolYear.schoolYearControllerRemove(id.toString()));
