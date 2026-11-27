import { useTranslation } from 'react-i18next';

import { ProjectUserStatisticsResponse } from '../../../shared/api';
import { PieChartComponent } from './pie-chart-component.tsx';

interface UserPieProps {
  users: ProjectUserStatisticsResponse;
}

/** Users by where they came from: social welfare or family center. */
export function SourceSystemPie({ users }: UserPieProps) {
  const { t } = useTranslation();
  return (
    <PieChartComponent
      data={[
        { name: t('Social welfare'), value: users.sourceSystems.czss },
        { name: t('Family center'), value: users.sourceSystems.obiteljskicentar },
      ]}
    />
  );
}

export function GenderPie({ users }: UserPieProps) {
  const { t } = useTranslation();
  return (
    <PieChartComponent
      data={[
        { name: t('Female'), value: users.femaleUsers },
        { name: t('Male'), value: users.maleUsers },
      ]}
    />
  );
}

export function AgeGroupPie({ users }: UserPieProps) {
  return (
    <PieChartComponent
      data={[
        { name: '<6', value: users.ageGroups.under6 },
        { name: '7 - 12', value: users.ageGroups.age7to12 },
        { name: '13 - 18', value: users.ageGroups.age13to18 },
        { name: '19 - 24', value: users.ageGroups.age19to24 },
      ]}
    />
  );
}

export function EnrollmentBasisPie({ users }: UserPieProps) {
  const { t } = useTranslation();
  return (
    <PieChartComponent
      data={[
        { name: t('Direct enrollment'), value: users.protectionTypes.zmn },
        { name: t('Recommendation'), value: users.protectionTypes.preporuka },
        { name: t('Foster parents'), value: users.protectionTypes.udomiteljstvo },
      ]}
    />
  );
}
