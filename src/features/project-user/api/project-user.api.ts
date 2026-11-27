import {
  client,
  type CreateProjectUserDto,
  type Paginated,
  type ProjectUser,
  queryRoots,
  request,
  type StudentOnSchoolYear,
  type UpdateProjectUserDto,
} from '../../../shared/api';

export const projectUserKeys = {
  all: [queryRoots.projectUser] as const,
  lists: () => [...projectUserKeys.all, 'list'] as const,
  list: (filter: UserListFilter) => [...projectUserKeys.lists(), filter] as const,
  detail: (id: number) => [...projectUserKeys.all, 'detail', id] as const,
};

/** A user row as listed; `schoolYearStatus` is present when the list is "enrolled on the school year". */
export type UserListItem = ProjectUser & { schoolYearStatus?: StudentOnSchoolYear['status'] };

export interface UserListFilter {
  page: number;
  query: string;
  /** `all`: every user. `enrolled`: only users enrolled (active) on `schoolYearId`. */
  scope: 'all' | 'enrolled';
  schoolYearId: number;
}

export function getUsers({ page, query, scope, schoolYearId }: UserListFilter) {
  if (scope === 'enrolled') {
    return request<Paginated<UserListItem>>(
      client.studentOnSchoolYear.studentOnSchoolYearControllerFindUsersBySchoolYear(
        schoolYearId.toString(),
        'dateOfEnrollment',
        undefined,
        page,
        'active',
        query,
        undefined,
      ),
    );
  }
  return request<Paginated<UserListItem>>(
    client.projectUser.projectUserControllerFindAll(schoolYearId, undefined, page, query),
  );
}

export const getUser = (id: number) =>
  request<ProjectUser>(client.projectUser.projectUserControllerFindOne(id.toString()));

export const createUser = (user: CreateProjectUserDto) =>
  request<ProjectUser>(client.projectUser.projectUserControllerCreate(user));

export const updateUser = (id: number, user: UpdateProjectUserDto) =>
  request<ProjectUser>(client.projectUser.projectUserControllerUpdate(id.toString(), user));
