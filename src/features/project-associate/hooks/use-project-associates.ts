import { useQuery } from '@tanstack/react-query';

import { getProjectAssociate, getProjectAssociates, projectAssociateKeys } from '../api/project-associate.api.ts';

export function useProjectAssociates(page: number, query: string) {
  return useQuery({
    queryKey: projectAssociateKeys.list(page, query),
    queryFn: ({ signal }) => getProjectAssociates(page, query, signal),
    keepPreviousData: true,
  });
}

export function useProjectAssociate(id: number | undefined) {
  return useQuery({
    queryKey: projectAssociateKeys.detail(id ?? 0),
    queryFn: () => getProjectAssociate(id ?? 0),
    enabled: id !== undefined,
  });
}
