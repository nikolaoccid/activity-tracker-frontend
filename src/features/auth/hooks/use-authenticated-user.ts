import { useQuery } from '@tanstack/react-query';

import { getMe } from '../api/auth.api.ts';
import { authKeys } from '../api/auth.api.ts';

/** The signed-in user, or `null` when anonymous or the session is rejected. Never throws into the UI. */
export function useAuthenticatedUser() {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: () => getMe().catch(() => null),
    staleTime: 5 * 60_000,
  });
}
