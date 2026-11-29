import { type EnrolledUserResponse, queryRoots } from '../../../shared/api';
import { useResourceMutation } from '../../../shared/api/use-resource-mutation.ts';
import { backendFormattedDate } from '../../../shared/utils/backend-formatted-date.ts';
import { createActivityEnrollment } from '../api/activity-enrollment.api.ts';
import { createEnrollment, enrollmentKeys, getEnrollment, updateEnrollment } from '../api/enrollment.api.ts';
import { projectUserKeys } from '../api/project-user.api.ts';

export interface Reenrolment {
  users: EnrolledUserResponse[];
  /** Previous school year, when there is one; the enrolment basis is copied from it. */
  fromSchoolYearId?: number;
  toSchoolYearId: number;
  /** yyyy-mm-dd, as the date field gives it; used for the school-year and the activity enrolments. */
  date: string;
  /** Activities every selected child joins, with what the child actually pays. */
  activities: { activityId: number; actualPrice: number }[];
}

/** Enrols one returning child: the basis is copied from the previous year; a withdrawn enrolment is re-activated. */
async function reenrolOne(user: EnrolledUserResponse, plan: Reenrolment) {
  const [previous, existing] = await Promise.all([
    plan.fromSchoolYearId ? getEnrollment(user.id, plan.fromSchoolYearId) : null,
    getEnrollment(user.id, plan.toSchoolYearId),
  ]);
  const form = {
    sourceSystem: previous?.sourceSystem ?? existing?.sourceSystem ?? 'czss',
    protectionType: previous?.protectionType ?? existing?.protectionType ?? 'zmn',
    dateOfEnrollment: plan.date,
  };
  const enrollment = existing
    ? await updateEnrollment(existing.id, { id: existing.id, status: 'active', ...form })
    : await createEnrollment({ userId: user.id, schoolYearId: plan.toSchoolYearId, status: 'active', ...form });
  for (const { activityId, actualPrice } of plan.activities) {
    await createActivityEnrollment({
      activityId,
      activityStatus: 'active',
      actualActivityCost: actualPrice,
      studentOnSchoolYearId: enrollment.id,
      enrollmentDate: backendFormattedDate(plan.date).toISOString(),
    });
  }
}

/** Re-enrols many returning users one after another; stops at the first failure (earlier children stay enrolled). */
export const useReenrol = () =>
  useResourceMutation({
    mutationFn: async (plan: Reenrolment) => {
      for (const user of plan.users) await reenrolOne(user, plan);
      return plan.users.length;
    },
    invalidate: [projectUserKeys.all, enrollmentKeys.all, [queryRoots.studentOnActivity], [queryRoots.statistics]],
    success: 'The users were enrolled on the academic year',
    error: 'Not every user could be enrolled, check the list and try again',
  });
