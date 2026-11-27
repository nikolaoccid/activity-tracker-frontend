import { useQuery } from '@tanstack/react-query';

import { api } from '../../../shared/api';

export function useGetDropdownCategories() {
  return useQuery({
    queryKey: ['getDropdownCategories'],
    queryFn: () => api.getDropdownCategories(),
  });
}
