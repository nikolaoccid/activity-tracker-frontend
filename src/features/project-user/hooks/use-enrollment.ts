import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';

import { CreateStudentOnSchoolYearDto, queryRoots, StudentOnSchoolYearResponse } from '../../../shared/api';
import { toastError, toastSuccess } from '../../../shared/utils/toast.ts';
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

function useInvalidateEnrollmentData() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all(
      [projectUserKeys.all, enrollmentKeys.all, [queryRoots.statistics]].map((key) =>
        queryClient.invalidateQueries(key),
      ),
    );
}

export type EnrollmentForm = Pick<CreateStudentOnSchoolYearDto, 'sourceSystem' | 'protectionType' | 'dateOfEnrollment'>;

/** Enrolls a user in a school year: creates the enrollment, or re-activates and updates an existing one. */
export function useEnrollUser(userId: number, schoolYearId: number) {
  const invalidate = useInvalidateEnrollmentData();
  return useMutation({
    mutationFn: ({ existing, form }: { existing?: StudentOnSchoolYearResponse | null; form: EnrollmentForm }) =>
      existing
        ? updateEnrollment(existing.id, { id: existing.id, status: 'active', ...form })
        : createEnrollment({ userId, schoolYearId, status: 'active', ...form }),
    onSuccess: async () => {
      await invalidate();
      toastSuccess(i18n.t('Successfully enrolled on the academic year.'));
    },
    onError: () => toastError(i18n.t('The user was not enrolled on the academic year')),
  });
}

/** Marks an enrollment inactive. */
export function useUnenrollUser() {
  const invalidate = useInvalidateEnrollmentData();
  return useMutation({
    mutationFn: (enrollment: StudentOnSchoolYearResponse) =>
      updateEnrollment(enrollment.id, { id: enrollment.id, status: 'inactive' }),
    onSuccess: async () => {
      await invalidate();
      toastSuccess(i18n.t('The user was successfully updated for the academic year.'));
    },
    onError: () => toastError(i18n.t('The user was not updated for the academic year')),
  });
}
