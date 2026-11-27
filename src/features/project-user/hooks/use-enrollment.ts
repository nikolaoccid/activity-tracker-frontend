import { useQuery } from '@tanstack/react-query';

import { CreateStudentOnSchoolYearDto, queryRoots, StudentOnSchoolYearResponse } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
import { createEnrollment, enrollmentKeys, getEnrollment, updateEnrollment } from '../api/enrollment.api.ts';
import { projectUserKeys } from '../api/project-user.api.ts';

/** The user's enrollment in the school year; `data` is `null` when they are not enrolled. */
export function useEnrollment(userId: number | undefined, schoolYearId: number | undefined) {
  return useQuery({
    queryKey: enrollmentKeys.forUser(userId ?? 0, schoolYearId ?? 0),
    queryFn: () => getEnrollment(userId ?? 0, schoolYearId ?? 0),
    enabled: userId !== undefined && schoolYearId !== undefined && schoolYearId > 0,
  });
}

/** An enrollment change also moves the user lists and the statistics. */
const STALE_WITH_ENROLLMENT = [projectUserKeys.all, enrollmentKeys.all, [queryRoots.statistics]];

export type EnrollmentForm = Pick<CreateStudentOnSchoolYearDto, 'sourceSystem' | 'protectionType' | 'dateOfEnrollment'>;

/** Enrolls a user in a school year: creates the enrollment, or re-activates and updates an existing one. */
export const useEnrollUser = (userId: number, schoolYearId: number) =>
  useResourceMutation({
    mutationFn: ({ existing, form }: { existing?: StudentOnSchoolYearResponse | null; form: EnrollmentForm }) =>
      existing
        ? updateEnrollment(existing.id, { id: existing.id, status: 'active', ...form })
        : createEnrollment({ userId, schoolYearId, status: 'active', ...form }),
    invalidate: STALE_WITH_ENROLLMENT,
    success: 'Successfully enrolled on the academic year.',
    error: 'The user was not enrolled on the academic year',
  });

/** Marks an enrollment inactive. */
export const useUnenrollUser = () =>
  useResourceMutation({
    mutationFn: (enrollment: StudentOnSchoolYearResponse) =>
      updateEnrollment(enrollment.id, { id: enrollment.id, status: 'inactive' }),
    invalidate: STALE_WITH_ENROLLMENT,
    success: 'The user was successfully updated for the academic year.',
    error: 'The user was not updated for the academic year',
  });
