import { useTranslation } from 'react-i18next';

import { ProjectUserResponse } from '../../../../shared/api';
import { croatianDateFormat } from '../../../../shared/utils/croatian-date-format.ts';
import { ProfileHeading } from '../../../shell';

/** Name, guardian and the edit button for the child's data. The enrolment status lives in the enrolment card. */
export function UserSummary({
  user,
  onEdit,
  usersUrl,
}: {
  user: ProjectUserResponse;
  onEdit: () => void;
  usersUrl: string;
}) {
  const { t } = useTranslation();
  return (
    <ProfileHeading
      backTo={usersUrl}
      backLabel={t('Back to users')}
      title={`${user.childName} ${user.childSurname}`}
      subtitle={`${t('Guardian')}: ${user.guardianName} ${user.guardianSurname} · ${t(
        'Date of birth',
      )}: ${croatianDateFormat(user.dateOfBirth)}`}
      onEdit={onEdit}
    />
  );
}
