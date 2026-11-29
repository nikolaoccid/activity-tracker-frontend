import { useTranslation } from 'react-i18next';

import { ProjectUserResponse, StudentOnSchoolYearResponse } from '../../../../shared/api';
import { Pill } from '../../../../shared/ui/pill.tsx';
import { croatianDateFormat } from '../../../../shared/utils/croatian-date-format.ts';
import { ProfileHeading } from '../../../shell';

/** Name, enrolment status and the edit button. What to do next lives in the enrolment card. */
export function UserSummary({
  user,
  enrollment,
  onEdit,
  usersUrl,
}: {
  user: ProjectUserResponse;
  enrollment: StudentOnSchoolYearResponse | null | undefined;
  onEdit: () => void;
  usersUrl: string;
}) {
  const { t } = useTranslation();
  const status =
    enrollment?.status === 'active' ? (
      <Pill tone="success">{t('Enrolled')}</Pill>
    ) : enrollment?.status === 'inactive' ? (
      <Pill tone="danger">{t('Withdrawn')}</Pill>
    ) : (
      <Pill tone="neutral">{t('Not enrolled')}</Pill>
    );
  return (
    <ProfileHeading
      backTo={usersUrl}
      backLabel={t('Back to users')}
      title={`${user.childName} ${user.childSurname}`}
      subtitle={`${t('Guardian')}: ${user.guardianName} ${user.guardianSurname} · ${t(
        'Date of birth',
      )}: ${croatianDateFormat(user.dateOfBirth)}`}
      status={status}
      onEdit={onEdit}
    />
  );
}
