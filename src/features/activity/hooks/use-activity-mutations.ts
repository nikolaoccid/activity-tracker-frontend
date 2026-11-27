import { QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { CreateActivityDto, queryRoots } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import { createActivity, deleteActivity, updateActivity } from '../api/activity.api.ts';

/** Associates embed their activities and statistics count them, so all three go stale together. */
const invalidateActivityData = (queryClient: QueryClient) =>
  Promise.all(
    [queryRoots.activity, queryRoots.projectAssociate, queryRoots.statistics].map((root) =>
      queryClient.invalidateQueries([root]),
    ),
  );

export function useSaveActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, activity }: { id?: number; activity: CreateActivityDto }) =>
      id === undefined ? createActivity(activity) : updateActivity(id, { ...activity, id }),
    onSuccess: async (_, { id }) => {
      await invalidateActivityData(queryClient);
      toastSuccess(i18n.t(id === undefined ? 'Activity successfully created' : 'Activity successfully updated'));
    },
    onError: () => toastError(i18n.t('Error, try again')),
  });
}

export function useDeleteActivity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteActivity,
    onSuccess: async () => {
      await invalidateActivityData(queryClient);
      toastSuccess(i18n.t('Successfully deleted the activity'));
    },
    onError: () => toastError(i18n.t('Error, try again')),
  });
}
