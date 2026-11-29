import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { MdArrowBack } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { ProjectUserResponse, StudentOnSchoolYearResponse } from '../../../../shared/api';
import { Card, CardBody } from '../../../../shared/ui/card.tsx';
import { Button, SecondaryButton } from '../../../../shared/ui/common-styles.ts';
import { Status } from '../../../../shared/ui/status.tsx';
import { colors } from '../../../../shared/ui/theme.ts';
import { croatianDateFormat } from '../../../../shared/utils/croatian-date-format.ts';
import { type StepId } from '../../model/enrollment-steps.ts';

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.textSlate};
`;

const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Name = styled.h1`
  margin: 0;
  font-family: Axiforma;
  font-size: 28px;
  letter-spacing: -0.01em;
  color: ${colors.navy950};
`;

const Sub = styled.p`
  margin: 4px 0 0;
  color: ${colors.textSlate};
`;

const Unfinished = styled(Card)`
  border-color: ${colors.blue200};
  background: linear-gradient(135deg, ${colors.blue50}, ${colors.white});
  > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
`;

/** Name, status and the one next thing to do: finish the enrolment when a step is still open. */
export function UserSummary({
  user,
  enrollment,
  nextStep,
  onEdit,
  onContinue,
  usersUrl,
}: {
  user: ProjectUserResponse;
  enrollment: StudentOnSchoolYearResponse | null | undefined;
  nextStep: StepId | null;
  onEdit: () => void;
  onContinue: () => void;
  usersUrl: string;
}) {
  const { t } = useTranslation();
  return (
    <>
      <Back to={usersUrl}>
        <MdArrowBack aria-hidden /> {t('Back to users')}
      </Back>
      <Top>
        <div>
          <Name>
            {user.childName} {user.childSurname}
          </Name>
          <Sub>
            {t('Guardian')}: {user.guardianName} {user.guardianSurname} · {t('Date of birth')}:{' '}
            {croatianDateFormat(user.dateOfBirth)}
          </Sub>
        </div>
        <Top>
          <Status status={enrollment?.status ?? 'inactive'} />
          <SecondaryButton type="button" onClick={onEdit}>
            {t('Edit details')}
          </SecondaryButton>
        </Top>
      </Top>
      {nextStep && (
        <Unfinished>
          <CardBody>
            <span>{t('Enrolment is not finished yet.')}</span>
            <Button type="button" onClick={onContinue}>
              {t('Continue enrolment')}
            </Button>
          </CardBody>
        </Unfinished>
      )}
    </>
  );
}
