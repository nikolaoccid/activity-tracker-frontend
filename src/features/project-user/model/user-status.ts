import { StudentOnSchoolYearResponse } from '../../../shared/api';
import { colors } from '../../../shared/ui/theme.ts';
import { UserListItem } from '../api/project-user.api.ts';

type EnrollmentStatus = StudentOnSchoolYearResponse['status'];

/**
 * The user's enrollment status in the school year, or null when never enrolled.
 * "Enrolled" lists carry it as `schoolYearStatus`; the plain list carries the full enrollments.
 */
export function enrollmentStatus(user: UserListItem, schoolYearId: number | undefined): EnrollmentStatus | null {
  if ('schoolYearStatus' in user) return user.schoolYearStatus;
  const enrollment = user.studentOnSchoolYear.find((e) => e.schoolYearId === schoolYearId);
  return enrollment ? (enrollment.status as EnrollmentStatus) : null;
}

/** Dot color in the user list. */
export function statusColor(status: EnrollmentStatus | null): string {
  if (status === 'active') return colors.dotGreen;
  if (status === 'inactive') return colors.dotRed;
  return colors.navy800;
}
