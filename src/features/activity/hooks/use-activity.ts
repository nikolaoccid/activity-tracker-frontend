import { useQuery } from '@tanstack/react-query';

import { type ActivityFilter, activityKeys, findActivities, getActivity } from '../api/activity.api.ts';

export function useActivity(activityId: number | undefined) {
  return useQuery({
    queryKey: activityKeys.detail(activityId ?? 0),
    queryFn: () => getActivity(activityId ?? 0),
    enabled: activityId !== undefined,
  });
}

/** Activities matching `filter`; fetches only while `enabled`. */
export function useActivities(filter: ActivityFilter, enabled = true) {
  return useQuery({
    queryKey: activityKeys.search(filter),
    queryFn: ({ signal }) => findActivities(filter, signal),
    enabled,
  });
}
