/** The steps of enrolling a child, in order. The URL of each step is fixed (see appRoutes). */
export type StepId = 'details' | 'enroll' | 'activities' | 'requests';

export const stepIds: StepId[] = ['details', 'enroll', 'activities', 'requests'];

export const stepIndex = (id: StepId) => stepIds.indexOf(id);

/** Path of a step under `/:startYear/users`. The details step of an existing user is edited from the user page. */
export function stepPath(startYear: string | number | undefined, userId: number | string | undefined, id: StepId) {
  const base = `/${startYear}/users`;
  if (id === 'details') return userId === undefined ? `${base}/new` : `${base}/${userId}/edit`;
  const segment = { enroll: 'enroll', activities: 'activities/new', requests: 'requests/new' }[id];
  return `${base}/${userId}/${segment}`;
}

interface Progress {
  enrolled: boolean;
  activityCount: number;
}

/** Where "Continue enrolment" leads: the first step the child has not completed. Requests stay optional, so they are never "open". */
export function firstOpenStep({ enrolled, activityCount }: Progress): StepId | null {
  if (!enrolled) return 'enroll';
  if (activityCount === 0) return 'activities';
  return null;
}
