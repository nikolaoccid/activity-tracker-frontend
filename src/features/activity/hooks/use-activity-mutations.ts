import { CreateActivityDto, queryRoots } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
import { activityKeys, createActivity, deleteActivity, updateActivity } from '../api/activity.api.ts';

/** Associates embed their activities and statistics count them, so all three go stale together. */
const STALE_WITH_ACTIVITIES = [activityKeys.all, [queryRoots.projectAssociate], [queryRoots.statistics]];

export const useSaveActivity = () =>
  useResourceMutation({
    mutationFn: ({ id, activity }: { id?: number; activity: CreateActivityDto }) =>
      id === undefined ? createActivity(activity) : updateActivity(id, { ...activity, id }),
    invalidate: STALE_WITH_ACTIVITIES,
    success: ({ id }) => (id === undefined ? 'Activity successfully created' : 'Activity successfully updated'),
  });

export const useDeleteActivity = () =>
  useResourceMutation({
    mutationFn: deleteActivity,
    invalidate: STALE_WITH_ACTIVITIES,
    success: 'Successfully deleted the activity',
  });
