import { StudentOnSchoolYear } from '../../../shared/api';
import { UserListItem } from '../api/project-user.api.ts';

type EnrollmentStatus = StudentOnSchoolYear['status'];

/**
 * The user's enrollment status in the school year, or null when never enrolled.
 * "Enrolled" lists carry it as `schoolYearStatus`; the plain list carries the full enrollments.
 */
export function enrollmentStatus(user: UserListItem, schoolYearId: number | undefined): EnrollmentStatus | null {
  if (user.schoolYearStatus) return user.schoolYearStatus;
  const enrollment = user.studentOnSchoolYear?.find((e) => e.schoolYearId === schoolYearId);
  return enrollment ? enrollment.status : null;
}

/** Dot color in the user list. */
export function statusColor(status: EnrollmentStatus | null): string {
  if (status === 'active') return 'green';
  if (status === 'inactive') return 'red';
  return '#00193f';
}
