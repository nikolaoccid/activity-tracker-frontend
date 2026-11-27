import { useParams } from 'react-router-dom';

import { useSelectedSchoolYear } from '../../school-year';
import { useEnrollment } from './use-enrollment.ts';
import { useUser } from './use-users.ts';

/**
 * The user in `:userId`, their enrollment in the school year in `:startYear`, and that school year.
 * `enrollment` is undefined while loading and `null` when the user is not enrolled.
 */
export function useUserEnrollment() {
  const { userId } = useParams();
  const { data: schoolYear, isLoading: isLoadingSchoolYear } = useSelectedSchoolYear();
  const { data: user, isLoading: isLoadingUser } = useUser(userId ? Number(userId) : undefined);
  const { data: enrollment } = useEnrollment(user?.id, schoolYear?.id);
  return { schoolYear, user, enrollment, isLoading: isLoadingSchoolYear || isLoadingUser };
}
