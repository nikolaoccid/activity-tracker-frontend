import { useQuery } from '@tanstack/react-query';

import { queryRoots, UpdateStudentOnActivityDto } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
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
const STALE_WITH_ATTENDANCE = [activityEnrollmentKeys.all, [queryRoots.userRequest], [queryRoots.statistics]];

export const useEnrollOnActivity = () =>
  useResourceMutation({
    mutationFn: (enrollment: NewActivityEnrollment) => createActivityEnrollment(enrollment),
    invalidate: STALE_WITH_ATTENDANCE,
    success: 'Successfully enrolled on the activity',
    error: 'Could not enroll the user on the activity',
  });

export const useUpdateActivityEnrollment = () =>
  useResourceMutation({
    mutationFn: ({ id, changes }: { id: number; changes: UpdateStudentOnActivityDto }) =>
      updateActivityEnrollment(id, changes),
    invalidate: STALE_WITH_ATTENDANCE,
    success: 'Operation successful',
  });

export const useRemoveActivityEnrollment = () =>
  useResourceMutation({
    mutationFn: (id: number) => deleteActivityEnrollment(id),
    invalidate: STALE_WITH_ATTENDANCE,
    success: 'Operation successful',
  });
