import { useTranslation } from 'react-i18next';

import { useSelectedSchoolYear } from '../../school-year';
import { HeaderTitle } from '../../shell';
import { useAssociateStatistics, useProjectUserStatistics } from '../hooks/use-statistics.ts';
import { overviewColumns } from '../model/category-columns.ts';
import { overviewWidgets } from '../model/widgets.ts';
import { CategoryStatsTable } from './category-stats-table.tsx';
import { Column, Container, Row } from './dashboard-layout.styles.ts';
import { SourceSystemPie } from './user-pies.tsx';
import { WidgetRow } from './widget-row.tsx';

/** The dashboard's first tab: headline figures, where users come from, and the top categories. */
export function Overview({ show }: { show: boolean }) {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: associates } = useAssociateStatistics(schoolYear ? schoolYear?.id : 0);
  const { data: users } = useProjectUserStatistics(schoolYear ? schoolYear?.id : 0);

  return (
    <Container show={show}>
      <WidgetRow widgets={overviewWidgets({ t, users, associates })} />
      <Row>
        {users && (
          <Column>
            <HeaderTitle>{t('User source system')}</HeaderTitle>
            <SourceSystemPie users={users} />
          </Column>
        )}
        <Column gap="2vw">
          <HeaderTitle>{t('Associates and users by categories')}</HeaderTitle>
          {associates && <CategoryStatsTable data={associates} columns={overviewColumns} limit={10} />}
        </Column>
      </Row>
    </Container>
  );
}
