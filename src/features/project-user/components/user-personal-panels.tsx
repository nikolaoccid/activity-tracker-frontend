import { useTranslation } from 'react-i18next';

import { ProjectUserResponse } from '../../../shared/api';
import { DetailRow, Section } from '../../../shared/ui/profile.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';

interface PanelProps {
  visible: boolean;
  user: ProjectUserResponse;
}

export function ChildPanel({ visible, user }: PanelProps) {
  const { t } = useTranslation();
  return (
    <Section current={visible}>
      <DetailRow label={t('Date of birth')}>{croatianDateFormat(user.dateOfBirth)}</DetailRow>
      <DetailRow label={t('Gender')}>{user.gender === 'male' ? t('Male') : t('Female')}</DetailRow>
      <DetailRow label={t("Child's personal identification number (PIN)")}>{user.oib}</DetailRow>
      <DetailRow label={t('Address')}>
        {user.address}, {user.city}
      </DetailRow>
      <DetailRow label={t('School')}>{user.school}</DetailRow>
    </Section>
  );
}

export function GuardianPanel({ visible, user }: PanelProps) {
  const { t } = useTranslation();
  return (
    <Section current={visible}>
      <DetailRow label={t('Guardian')}>
        {user.guardianName} {user.guardianSurname}
      </DetailRow>
      <DetailRow label={t('Phone number')}>{user.mobilePhone}</DetailRow>
      <DetailRow label={t('Email')}>{user.email}</DetailRow>
    </Section>
  );
}
