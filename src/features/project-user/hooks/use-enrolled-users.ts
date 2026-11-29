import { useQuery } from '@tanstack/react-query';

import { type EnrolledUserResponse } from '../../../shared/api';
import { getUsers, projectUserKeys } from '../api/project-user.api.ts';

const PAGE_SIZE = 100;

/** Every user, enrolled or not, all pages; the re-enrolment screen needs everyone who could be enrolled. */
export const useAllUsers = (schoolYearId: number | undefined) => useUsersOfScope('all', schoolYearId);

/** Every user enrolled (active) on the school year, all pages. */
export const useEnrolledUsers = (schoolYearId: number | undefined) => useUsersOfScope('enrolled', schoolYearId);

function useUsersOfScope(scope: 'all' | 'enrolled', schoolYearId: number | undefined) {
  return useQuery({
    queryKey: [...projectUserKeys.all, `${scope}-all`, schoolYearId ?? 0],
    enabled: schoolYearId !== undefined && schoolYearId > 0,
    queryFn: async ({ signal }) => {
      const users: EnrolledUserResponse[] = [];
      for (let page = 1; ; page++) {
        const result = await getUsers(
          { page, query: '', scope, schoolYearId: schoolYearId ?? 0, limit: PAGE_SIZE },
          signal,
        );
        users.push(...(result.items as EnrolledUserResponse[]));
        if (page >= (result.meta.totalPages ?? 1)) return users;
      }
    },
  });
}
