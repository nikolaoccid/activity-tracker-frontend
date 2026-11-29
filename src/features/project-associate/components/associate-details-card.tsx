import { useTranslation } from 'react-i18next';

import { ProjectAssociateDetailResponse } from '../../../shared/api';
import { Card, CardBody, CardHeader } from '../../../shared/ui/card.tsx';
import { DetailRow } from '../../../shared/ui/profile.tsx';

/** Category, contact person, email and address of the club. */
export function AssociateDetailsCard({ associate }: { associate: ProjectAssociateDetailResponse }) {
  const { t } = useTranslation();
  return (
    <Card>
      <CardHeader>
        <h2>{t('Details')}</h2>
      </CardHeader>
      <CardBody>
        <DetailRow label={t('Category')}>{associate.category?.categoryName}</DetailRow>
        <DetailRow label={t('Contact person')}>
          {associate.contactPerson} {associate.mobilePhone ? `· ${associate.mobilePhone}` : ''}
        </DetailRow>
        <DetailRow label={t('Email')}>{associate.email}</DetailRow>
        <DetailRow label={t('Address')}>
          {associate.address}, {associate.city}
        </DetailRow>
      </CardBody>
    </Card>
  );
}
