import { ProjectUserResponse } from '../../../shared/api';
import { frontendFormattedDate } from '../../../shared/utils/frontend-formatted-date.ts';

/** Starting values of the user form: the stored user when editing, empty fields (male) when creating. */
export function userFormValues(user?: ProjectUserResponse) {
  return {
    oib: user?.oib ?? '',
    gender: user?.gender ?? 'male',
    guardianName: user?.guardianName ?? '',
    guardianSurname: user?.guardianSurname ?? '',
    childName: user?.childName ?? '',
    childSurname: user?.childSurname ?? '',
    dateOfBirth: frontendFormattedDate(user?.dateOfBirth) ?? '',
    address: user?.address ?? '',
    city: user?.city ?? '',
    school: user?.school ?? '',
    mobilePhone: user?.mobilePhone ?? '',
    email: user?.email ?? '',
  };
}
