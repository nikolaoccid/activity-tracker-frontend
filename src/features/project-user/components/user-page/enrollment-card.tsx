import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { StudentOnSchoolYearResponse } from '../../../../shared/api';
import { Card, CardBody, CardHeader } from '../../../../shared/ui/card.tsx';
import { Button, SecondaryButton } from '../../../../shared/ui/common-styles.ts';
import { Pill } from '../../../../shared/ui/pill.tsx';
import { DetailRow } from '../../../../shared/ui/profile.tsx';
import { colors } from '../../../../shared/ui/theme.ts';
import { croatianDateFormat } from '../../../../shared/utils/croatian-date-format.ts';
import { enrollmentBasisLabel } from '../../model/enrollment-labels.ts';

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
`;

const Withdraw = styled(SecondaryButton)`
  color: ${colors.dangerText};
`;

/** Step 2 of the flow as a card: whether the child is enrolled on the school year, and the one action that changes it. */
export function EnrollmentCard({
  year,
  enrollment,
  onEnroll,
  onEdit,
  onWithdraw,
}: {
  year: string;
  enrollment: StudentOnSchoolYearResponse | null | undefined;
  onEnroll: () => void;
  onEdit: () => void;
  onWithdraw: () => void;
}) {
  const { t } = useTranslation();
  const active = enrollment?.status === 'active';
  return (
    <Card>
      <CardHeader>
        <h2>{t('Enrolment {{year}}', { year })}</h2>
        {active && <Pill tone="success">{t('Enrolled')}</Pill>}
        {enrollment?.status === 'inactive' && <Pill tone="danger">{t('Withdrawn')}</Pill>}
      </CardHeader>
      <CardBody>
        {active ? (
          <>
            <DetailRow label={t('Enrollment basis')}>{enrollmentBasisLabel(enrollment, t)}</DetailRow>
            <DetailRow label={t('Enrollment date')}>{croatianDateFormat(enrollment.dateOfEnrollment)}</DetailRow>
            <Actions>
              <SecondaryButton type="button" onClick={onEdit}>
                {t('Edit')}
              </SecondaryButton>
              <Withdraw type="button" onClick={onWithdraw}>
                {t('Withdraw')}
              </Withdraw>
            </Actions>
          </>
        ) : (
          <>
            {enrollment?.status === 'inactive'
              ? t('Withdrawn from {{year}}', { year })
              : t('Not enrolled in {{year}}', { year })}
            <Actions>
              <Button type="button" onClick={onEnroll}>
                {t('Enrol in {{year}}', { year })}
              </Button>
            </Actions>
          </>
        )}
      </CardBody>
    </Card>
  );
}
