import { useQuery } from '@tanstack/react-query';

import { getUser, getUsers, projectUserKeys, type UserListFilter } from '../api/project-user.api.ts';

/** One page of users. Waits until the school year is known (`schoolYearId > 0`). */
export function useUsers(filter: UserListFilter) {
  return useQuery({
    queryKey: projectUserKeys.list(filter),
    queryFn: ({ signal }) => getUsers(filter, signal),
    enabled: filter.schoolYearId > 0,
    keepPreviousData: true,
  });
}

export function useUser(id: number | undefined) {
  return useQuery({
    queryKey: projectUserKeys.detail(id ?? 0),
    queryFn: () => getUser(id ?? 0),
    enabled: id !== undefined,
  });
}
