import { useTranslation } from 'react-i18next';

import { useSelectedSchoolYear } from '../../school-year';
import { HeaderTitle } from '../../shell';
import { useProjectUserStatistics } from '../hooks/use-statistics.ts';
import { usersTabWidgets } from '../model/widgets.ts';
import { Column, Container, Row } from './dashboard-layout.styles.ts';
import { AgeGroupPie, EnrollmentBasisPie, GenderPie, SourceSystemPie } from './user-pies.tsx';
import { WidgetRow } from './widget-row.tsx';

/** The dashboard's users tab: totals and how users split by source, basis, gender and age. */
export function UsersDashboard({ show }: { show: boolean }) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: users } = useProjectUserStatistics(schoolYear ? schoolYear?.id : 0);

  return (
    <Container show={show}>
      <WidgetRow widgets={usersTabWidgets({ t, users })} />
      <Row>
        <Column>
          <HeaderTitle>{t('User source system')}</HeaderTitle>
          {users && <SourceSystemPie users={users} />}
        </Column>
        <Column>
          <HeaderTitle>{t('Users by enrollment basis')}</HeaderTitle>
          {users && <EnrollmentBasisPie users={users} />}
        </Column>
      </Row>
      <Row>
        <Column>
          <HeaderTitle>{t('Users by gender')}</HeaderTitle>
          {users && <GenderPie users={users} />}
        </Column>
        <Column>
          <HeaderTitle>{t('Users by age group')}</HeaderTitle>
          {users?.ageGroups && <AgeGroupPie users={users} />}
        </Column>
      </Row>
    </Container>
  );
}
