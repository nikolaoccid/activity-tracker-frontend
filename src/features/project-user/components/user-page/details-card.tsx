import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ProjectUserResponse } from '../../../../shared/api';
import { Card, CardBody, CardHeader } from '../../../../shared/ui/card.tsx';
import { DetailRow } from '../../../../shared/ui/profile.tsx';
import { colors, media } from '../../../../shared/ui/theme.ts';
import { croatianDateFormat } from '../../../../shared/utils/croatian-date-format.ts';

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 32px;
  ${media.phone} {
    grid-template-columns: 1fr;
  }
  h3 {
    margin: 0 0 4px;
    font-family: Axiforma;
    font-size: 14px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: ${colors.textSlate};
  }
`;

/** The child's and the guardian's data, read-only; editing is one button away. */
export function DetailsCard({ user }: { user: ProjectUserResponse }) {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <h2>{t('Details')}</h2>
      </CardHeader>
      <CardBody>
        <Columns>
          <div>
            <h3>{t('Child')}</h3>
            <DetailRow label={t('Gender')}>{user.gender === 'male' ? t('Male') : t('Female')}</DetailRow>
            <DetailRow label={t('Date of birth')}>{croatianDateFormat(user.dateOfBirth)}</DetailRow>
            <DetailRow label={t("Child's personal identification number (PIN)")}>{user.oib}</DetailRow>
            <DetailRow label={t('Address')}>
              {user.address}, {user.city}
            </DetailRow>
            <DetailRow label={t('School')}>{user.school}</DetailRow>
          </div>
          <div>
            <h3>{t('Guardian')}</h3>
            <DetailRow label={t('Name')}>
              {user.guardianName} {user.guardianSurname}
            </DetailRow>
            <DetailRow label={t('Phone number')}>{user.mobilePhone}</DetailRow>
            <DetailRow label={t('Email')}>{user.email}</DetailRow>
          </div>
        </Columns>
      </CardBody>
    </Card>
  );
}
