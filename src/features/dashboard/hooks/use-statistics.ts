import { useQuery } from '@tanstack/react-query';

import { getAssociateStatistics, getProjectUserStatistics, statisticsKeys } from '../api/statistics.api.ts';

/** Statistics wait for a real school year id (> 0). */
export function useAssociateStatistics(schoolYearId: number) {
  return useQuery({
    queryKey: statisticsKeys.associates(schoolYearId),
    queryFn: () => getAssociateStatistics(schoolYearId),
    enabled: schoolYearId > 0,
  });
}

export function useProjectUserStatistics(schoolYearId: number) {
  return useQuery({
    queryKey: statisticsKeys.users(schoolYearId),
    queryFn: () => getProjectUserStatistics(schoolYearId),
    enabled: schoolYearId > 0,
  });
}
