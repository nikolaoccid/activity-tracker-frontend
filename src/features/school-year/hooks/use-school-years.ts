import { useQuery } from '@tanstack/react-query';

import { getSchoolYears, schoolYearKeys } from '../api/school-year.api.ts';

export function useSchoolYears(page = 1, query = '') {
  return useQuery({
    queryKey: schoolYearKeys.list(page, query),
    queryFn: ({ signal }) => getSchoolYears(page, query, signal),
    keepPreviousData: true,
  });
}
