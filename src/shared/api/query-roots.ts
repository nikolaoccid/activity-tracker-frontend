/**
 * First element of every TanStack Query key, one per backend resource.
 * Feature key factories build on these. Because the backend nests resources (an associate carries its activities,
 * statistics derive from enrollments), a mutation sometimes has to invalidate a root owned by another feature;
 * naming the roots here lets it do that without importing that feature.
 */
export const queryRoots = {
  auth: 'auth',
  schoolYear: 'school-year',
  category: 'category',
  projectAssociate: 'project-associate',
  activity: 'activity',
  projectUser: 'project-user',
  studentOnSchoolYear: 'student-on-school-year',
  studentOnActivity: 'student-on-activity',
  userRequest: 'user-request',
  statistics: 'statistics',
} as const;
