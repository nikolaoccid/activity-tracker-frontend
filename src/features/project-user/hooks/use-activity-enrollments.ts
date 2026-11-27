import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { queryRoots, UpdateStudentOnActivityDto } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
import {
  activityEnrollmentKeys,
  createActivityEnrollment,
  deleteActivityEnrollment,
  getActivityEnrollments,
  type NewActivityEnrollment,
  updateActivityEnrollment,
} from '../api/activity-enrollment.api.ts';

/** The activities a user attends in a school year; waits until the enrollment id is known. */
export function useActivityEnrollments(studentOnSchoolYearId: number | undefined) {
  return useQuery({
    queryKey: activityEnrollmentKeys.forEnrollment(studentOnSchoolYearId ?? 0),
    queryFn: () => getActivityEnrollments(studentOnSchoolYearId ?? 0),
    enabled: studentOnSchoolYearId !== undefined,
  });
}

/** Attendance changes also move statistics and the requests tied to an attendance, so all of them go stale. */
function useActivityEnrollmentMutation<TVariables>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
  messages: { success: string; error: string },
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      await Promise.all(
        [activityEnrollmentKeys.all, [queryRoots.userRequest], [queryRoots.statistics]].map((key) =>
          queryClient.invalidateQueries(key),
        ),
      );
      toastSuccess(i18n.t(messages.success));
    },
    onError: () => toastError(i18n.t(messages.error)),
  });
}

export const useEnrollOnActivity = () =>
  useActivityEnrollmentMutation((enrollment: NewActivityEnrollment) => createActivityEnrollment(enrollment), {
    success: 'Successfully enrolled on the activity',
    error: 'Could not enroll the user on the activity',
  });

export const useUpdateActivityEnrollment = () =>
  useActivityEnrollmentMutation(
    ({ id, changes }: { id: number; changes: UpdateStudentOnActivityDto }) => updateActivityEnrollment(id, changes),
    { success: 'Operation successful', error: 'Error, try again' },
  );

export const useRemoveActivityEnrollment = () =>
  useActivityEnrollmentMutation((id: number) => deleteActivityEnrollment(id), {
    success: 'Operation successful',
    error: 'Error, try again',
  });
