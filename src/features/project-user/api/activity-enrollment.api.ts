import {
  client,
  type CreateStudentOnActivityDto,
  queryRoots,
  request,
  type StudentOnActivity,
  type UpdateStudentOnActivityDto,
} from '../../../shared/api';

/** A user's attendance of one activity (`StudentOnActivity` in the backend). */
export const activityEnrollmentKeys = {
  all: [queryRoots.studentOnActivity] as const,
  forEnrollment: (studentOnSchoolYearId: number) => [...activityEnrollmentKeys.all, studentOnSchoolYearId] as const,
};

export const getActivityEnrollments = (studentOnSchoolYearId: number) =>
  request<StudentOnActivity[]>(client.studentOnActivity.studentOnActivityControllerFindAll(studentOnSchoolYearId));

/** The OpenAPI document marks `unenrollmentDate` as required, but a new enrollment has none. */
export type NewActivityEnrollment = Omit<CreateStudentOnActivityDto, 'unenrollmentDate'> & {
  unenrollmentDate?: string;
};

export const createActivityEnrollment = (enrollment: NewActivityEnrollment) =>
  request<StudentOnActivity>(
    client.studentOnActivity.studentOnActivityControllerCreate(enrollment as CreateStudentOnActivityDto),
  );

export const updateActivityEnrollment = (id: number, enrollment: UpdateStudentOnActivityDto) =>
  request<StudentOnActivity>(client.studentOnActivity.studentOnActivityControllerUpdate(id.toString(), enrollment));

export const deleteActivityEnrollment = (id: number) =>
  request<void>(client.studentOnActivity.studentOnActivityControllerRemove(id.toString()));
