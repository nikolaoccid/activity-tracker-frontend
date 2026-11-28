import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { StudentOnSchoolYearResponse } from '../../../shared/api';
import { Button } from '../../../shared/ui/common-styles.ts';
import { DetailRow, Section } from '../../../shared/ui/profile.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { enrollmentBasisLabel } from '../model/enrollment-labels.ts';

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 15px;
`;

interface UserEnrollmentPanelProps {
  visible: boolean;
  /** `null` when the user is not enrolled in the selected school year. */
  enrollment: StudentOnSchoolYearResponse | null | undefined;
  onEnroll: () => void;
  onUnenroll: () => void;
}

/** Enrollment basis and date for the school year, with the button to enroll or withdraw. */
export function UserEnrollmentPanel({ visible, enrollment, onEnroll, onUnenroll }: UserEnrollmentPanelProps) {
  const { t } = useTranslation();
  const active = enrollment?.status === 'active';
  return (
    <Section current={visible}>
      <DetailRow label={t('Enrollment basis')}>{enrollmentBasisLabel(enrollment, t)}</DetailRow>
      <DetailRow label={t('Enrollment date')}>
        {active ? croatianDateFormat(enrollment.dateOfEnrollment) : t('Not enrolled')}
      </DetailRow>
      <ButtonContainer>
        {enrollment === null || enrollment?.status === 'inactive' ? (
          <Button backgroundColor={colors.success} onClick={onEnroll}>
            {t('Enroll on the academic year')}
          </Button>
        ) : (
          <Button backgroundColor={colors.danger} onClick={onUnenroll}>
            {t('Withdraw enrollment on the academic year')}
          </Button>
        )}
      </ButtonContainer>
    </Section>
  );
}
