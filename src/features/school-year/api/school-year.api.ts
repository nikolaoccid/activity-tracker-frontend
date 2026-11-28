import { client, queryRoots, request } from '../../../shared/api';

export const schoolYearKeys = {
  all: [queryRoots.schoolYear] as const,
  lists: () => [...schoolYearKeys.all, 'list'] as const,
  list: (page: number, query: string) => [...schoolYearKeys.lists(), { page, query }] as const,
  detail: (startYear: number) => [...schoolYearKeys.all, 'detail', startYear] as const,
};

/** `signal` lets the query layer cancel a request that a newer one made obsolete. */
export const getSchoolYears = (page: number, query: string, signal?: AbortSignal) =>
  request(client.schoolYear.schoolYearControllerFindAll(query, page, undefined, { signal }));

export const getSchoolYear = (startYear: number) =>
  request(client.schoolYear.schoolYearControllerFindOneByStartYear(startYear));

/** A school year runs from `startYear` to the next calendar year. */
export const createSchoolYear = (startYear: number) =>
  request(client.schoolYear.schoolYearControllerCreate({ startYear, endYear: startYear + 1 }));

export const deleteSchoolYear = (id: number) => request(client.schoolYear.schoolYearControllerRemove(id));
