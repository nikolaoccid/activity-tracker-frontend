import {
  client,
  type CreateStudentOnSchoolYearDto,
  queryRoots,
  request,
  type StudentOnSchoolYear,
  type UpdateStudentOnSchoolYearDto,
} from '../../../shared/api';

/** "Enrollment" is a user's membership in one school year (`StudentOnSchoolYear` in the backend). */
export const enrollmentKeys = {
  all: [queryRoots.studentOnSchoolYear] as const,
  forUser: (userId: number, schoolYearId: number) => [...enrollmentKeys.all, { userId, schoolYearId }] as const,
};

/**
 * The user's enrollment in the school year, or `null` when not enrolled
 * (the backend answers 200 with an empty body in that case).
 */
export const getEnrollment = async (userId: number, schoolYearId: number) =>
  (await request<StudentOnSchoolYear | ''>(
    client.studentOnSchoolYear.studentOnSchoolYearControllerFindAll(schoolYearId, userId),
  )) || null;

export const createEnrollment = (enrollment: CreateStudentOnSchoolYearDto) =>
  request<StudentOnSchoolYear>(client.studentOnSchoolYear.studentOnSchoolYearControllerCreate(enrollment));

export const updateEnrollment = (id: number, enrollment: UpdateStudentOnSchoolYearDto) =>
  request<StudentOnSchoolYear>(
    client.studentOnSchoolYear.studentOnSchoolYearControllerUpdate(id.toString(), enrollment),
  );
