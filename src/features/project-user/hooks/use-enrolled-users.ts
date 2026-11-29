import { useQuery } from '@tanstack/react-query';

import { type EnrolledUserResponse } from '../../../shared/api';
import { getUsers, projectUserKeys } from '../api/project-user.api.ts';

const PAGE_SIZE = 100;

/** Every user enrolled (active) on the school year, all pages; the re-enrolment screen needs the whole year at once. */
export function useEnrolledUsers(schoolYearId: number | undefined) {
  return useQuery({
    queryKey: [...projectUserKeys.all, 'enrolled-all', schoolYearId ?? 0],
    enabled: schoolYearId !== undefined && schoolYearId > 0,
    queryFn: async ({ signal }) => {
      const users: EnrolledUserResponse[] = [];
      for (let page = 1; ; page++) {
        const result = await getUsers(
          { page, query: '', scope: 'enrolled', schoolYearId: schoolYearId ?? 0, limit: PAGE_SIZE },
          signal,
        );
        users.push(...(result.items as EnrolledUserResponse[]));
        if (page >= (result.meta.totalPages ?? 1)) return users;
      }
    },
  });
}
