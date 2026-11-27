import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { RowContainer } from '../../shell';
import { Submenu } from '../../shell';
import { BarChartComponent } from '../components/bar-chart-component.tsx';
import { BigBanner } from '../components/big-banner.tsx';
import { PieChartComponent } from '../components/pie-chart-component.tsx';
import { ResponsiveTableComponent } from '../components/responsive-table-component.tsx';
import { SmallBanner } from '../components/small-banner.tsx';
import { TinyBarChartsComponent } from '../components/tiny-bar-charts.tsx';
import { useAssociateStatistics, useProjectUserStatistics } from '../hooks/use-statistics.ts';

const RowCenteredWithGap = styled(RowContainer)`
  justify-content: center;
  gap: 10px;
`;
export const Statistics = () => {
  const { t } = useTranslation();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: associateStatistics } = useAssociateStatistics(schoolYear?.id ?? 0);
  const { data: users } = useProjectUserStatistics(schoolYear?.id ?? 0);
  const years = `${schoolYear?.startYear ?? ''} / ${schoolYear?.endYear ?? ''}`;

  return (
    <PageContainer as="main">
      <CenterContent>
        <Submenu />
        <h1>
          {t('Users statistics')} {years}
        </h1>
        {users && <BigBanner text={t('Estimated project value')} count={users.estimatedProjectValue} euro />}

        <RowCenteredWithGap>
          {users && <SmallBanner text={t('Total users')} count={users.totalUsers} />}
          {users && <SmallBanner text={t('Total activities')} count={users.totalActivities} />}
        </RowCenteredWithGap>
        <h2>{t('Users by gender and age')}</h2>
        <RowCenteredWithGap>
          {users && (
            <PieChartComponent
              data={[
                { name: t('Female'), value: users.femaleUsers },
                { name: t('Male'), value: users.maleUsers },
              ]}
            />
          )}
          {users?.ageGroups && (
            <PieChartComponent
              data={[
                { name: '<6', value: users.ageGroups.under6 },
                { name: '7 - 12', value: users.ageGroups.age7to12 },
                { name: '13 - 18', value: users.ageGroups.age13to18 },
                { name: '19 - 24', value: users.ageGroups.age19to24 },
              ]}
            />
          )}
        </RowCenteredWithGap>
        <h2>{t('User source system')}</h2>
        {users && (
          <TinyBarChartsComponent
            data={[
              { name: t('Social welfare'), count: users.sourceSystems.czss },
              { name: t('Family center'), count: users.sourceSystems.obiteljskicentar },
            ]}
            color="#82ca9d"
          />
        )}

        <h2>{t('Users by activities')}</h2>
        {users && (
          <BarChartComponent
            totalLabel={t('Total activities')}
            activeLabel={t('Activities')}
            data={[
              { name: t('Active activities'), total: users.totalActivities, active: users.activeActivities },
              { name: t('Pending activities'), total: users.totalActivities, active: users.pendingActivities },
              { name: t('Inactive activities'), total: users.totalActivities, active: users.inactiveActivities },
            ]}
          />
        )}

        <h2>{t('Users by enrollment basis')}</h2>
        {users && (
          <TinyBarChartsComponent
            data={[
              { name: t('Direct enrollment'), count: users.protectionTypes.zmn },
              { name: t('Recommendation'), count: users.protectionTypes.preporuka },
              { name: t('Foster parents'), count: users.protectionTypes.udomiteljstvo },
            ]}
            color="#004279"
          />
        )}
        <h1>
          {t('Associates statistics')} {years}
        </h1>
        <RowCenteredWithGap>
          {associateStatistics && (
            <SmallBanner text={t('Total project associates')} count={associateStatistics[0]?.totalAssociates} />
          )}
          {users && <SmallBanner text={t('Total activities')} count={users.totalActivities} />}
        </RowCenteredWithGap>
        <h2>{t('Associates by categories')}</h2>
        {associateStatistics && <ResponsiveTableComponent data={associateStatistics} />}
      </CenterContent>
    </PageContainer>
  );
};
