import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

import { getSchoolYear, schoolYearKeys } from '../api/school-year.api.ts';

export function useSchoolYear(startYear: number | undefined) {
  return useQuery({
    queryKey: schoolYearKeys.detail(startYear ?? 0),
    queryFn: () => getSchoolYear(startYear ?? 0),
    enabled: startYear !== undefined,
    staleTime: 5 * 60_000,
  });
}

/** `:startYear` from the URL as an integer, or undefined when absent or not a number. */
export function useSchoolYearFromParams(): number | undefined {
  const { startYear } = useParams();
  const parsed = Number.parseInt(startYear ?? '', 10);
  return Number.isInteger(parsed) ? parsed : undefined;
}

/** The school year selected by the URL. `error` is set when the URL has no valid year. */
export function useSelectedSchoolYear() {
  const startYear = useSchoolYearFromParams();
  const { isLoading, data, error } = useSchoolYear(startYear);

  if (startYear === undefined) {
    return { isLoading: false, data: undefined, error: new Error('Invalid school year') };
  }
  return { isLoading, data, error };
}
