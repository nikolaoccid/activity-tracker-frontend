import {
  client,
  type CreateProjectUserDto,
  type EnrolledUserResponse,
  type PageMeta,
  type ProjectUserWithEnrolmentsResponse,
  queryRoots,
  request,
  type UpdateProjectUserDto,
} from '../../../shared/api';

export const projectUserKeys = {
  all: [queryRoots.projectUser] as const,
  lists: () => [...projectUserKeys.all, 'list'] as const,
  list: (filter: UserListFilter) => [...projectUserKeys.lists(), filter] as const,
  detail: (id: number) => [...projectUserKeys.all, 'detail', id] as const,
};

/** A user row as listed: the plain list carries each user's enrolments, the "enrolled" list the status for the year. */
export type UserListItem = ProjectUserWithEnrolmentsResponse | EnrolledUserResponse;

export interface UserListFilter {
  page: number;
  query: string;
  /** `all`: every user. `enrolled`: only users enrolled (active) on `schoolYearId`. */
  scope: 'all' | 'enrolled';
  schoolYearId: number;
}

export function getUsers({ page, query, scope, schoolYearId }: UserListFilter, signal?: AbortSignal) {
  if (scope === 'enrolled') {
    return request<{ items: UserListItem[]; meta: PageMeta }>(
      client.studentOnSchoolYear.studentOnSchoolYearControllerFindUsersBySchoolYear(
        schoolYearId,
        query,
        page,
        undefined,
        'active',
        'dateOfEnrollment',
        { signal },
      ),
    );
  }
  return request<{ items: UserListItem[]; meta: PageMeta }>(
    client.projectUser.projectUserControllerFindAll(query, page, undefined, schoolYearId, { signal }),
  );
}

export const getUser = (id: number) => request(client.projectUser.projectUserControllerFindOne(id));

export const createUser = (user: CreateProjectUserDto) => request(client.projectUser.projectUserControllerCreate(user));

export const updateUser = (id: number, user: UpdateProjectUserDto) =>
  request(client.projectUser.projectUserControllerUpdate(id, user));
