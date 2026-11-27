import { useTranslation } from 'react-i18next';

import { CreateSchoolYear } from '../../school-year';
import { DashboardContainer, RouteFlyout } from '../../shell';
import { SchoolYearsPage } from './school-years-page.tsx';

function NewSchoolYear() {
  return <CreateSchoolYear hideHero />;
}

export function SchoolYearsContainer() {
  const { t } = useTranslation();
  return (
    <DashboardContainer>
      <SchoolYearsPage />
      <RouteFlyout
        routes={[
          { pattern: '/:startYear/school-years/new', title: t('Add new academic year'), Component: NewSchoolYear },
        ]}
      />
    </DashboardContainer>
  );
}
