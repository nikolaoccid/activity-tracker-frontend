import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ProjectUserResponse, StudentOnActivityDetailResponse } from '../../../shared/api';
import { DetailRow, Section } from '../../../shared/ui/profile.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { formatPrice } from '../../../shared/utils/format-price.ts';

const AutoHeightSection = styled(Section)`
  height: auto;
`;

interface ActivityDetailsProps {
  user: ProjectUserResponse;
  enrollment: StudentOnActivityDetailResponse | undefined;
}

/** What one user's attendance of one activity looks like: club, prices, dates. */
export function ActivityDetails({ user, enrollment }: ActivityDetailsProps) {
  const { t } = useTranslation();
  const activity = enrollment?.activity;
  return (
    <AutoHeightSection current={true}>
      <DetailRow label={t('Associate')}>
        {activity?.projectAssociate?.clubName} - {activity?.activityName}
      </DetailRow>
      <DetailRow label={t('User')}>
        {user.childName} {user.childSurname}
      </DetailRow>
      <DetailRow label={t('Actual activity price (EUR)')}>
        {formatPrice(enrollment?.actualActivityCost, t('Free'))}
      </DetailRow>
      <DetailRow label={t('Full activity price')}>{formatPrice(activity?.activityPrice, t('Free'))}</DetailRow>
      <DetailRow label={t('Enrollment date')}>{croatianDateFormat(enrollment?.enrollmentDate, true)}</DetailRow>
      <DetailRow label={t('Withdrawal date')}>{croatianDateFormat(enrollment?.unenrollmentDate, true)}</DetailRow>
    </AutoHeightSection>
  );
}
