import styled from '@emotion/styled';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { RowContainer } from '../../shell';
import { Submenu } from '../../shell';
import { BarChartComponent } from '../components/bar-chart-component.tsx';
import { BigBanner } from '../components/big-banner.tsx';
import { PieChartComponent } from '../components/pie-chart-component.tsx';
import ResponsiveTableComponent from '../components/responsive-table-component.tsx';
import { SmallBanner } from '../components/small-banner.tsx';
import { TinyBarChartsComponent } from '../components/tiny-bar-charts.tsx';
import { useAssociateStatistics, useProjectUserStatistics } from '../hooks/use-statistics.ts';

const RowCenteredWithGap = styled(RowContainer)`
  justify-content: center;
  gap: 10px;
`;
export const Statistics = () => {
  const { data: schoolYear } = useSelectedSchoolYear();
  const { data: associateStatistics } = useAssociateStatistics(schoolYear ? schoolYear?.id : 0);
  const { data: projectUserStatistics } = useProjectUserStatistics(schoolYear ? schoolYear?.id : 0);

  return (
    <PageContainer>
      <CenterContent>
        <Submenu />
        <h1>
          Statistika korisnika {schoolYear ? schoolYear?.startYear : ''} / {schoolYear ? schoolYear?.endYear : ''}
        </h1>
        {projectUserStatistics && (
          <BigBanner
            text="Procijenjena vrijednost projekta"
            count={projectUserStatistics?.estimatedProjectValue}
            euro={true}
          />
        )}

        <RowCenteredWithGap>
          {projectUserStatistics && <SmallBanner text="Ukupno korisnika" count={projectUserStatistics?.totalUsers} />}
          {projectUserStatistics && (
            <SmallBanner text="Ukupno aktivnosti" count={projectUserStatistics?.totalActivities} />
          )}
        </RowCenteredWithGap>
        <h2>Statistika korisnika po spolu i godinama</h2>
        <RowCenteredWithGap>
          {projectUserStatistics && (
            <PieChartComponent
              data={[
                { name: 'zensko', value: projectUserStatistics.femaleUsers },
                { name: 'musko', value: projectUserStatistics.maleUsers },
              ]}
            />
          )}

          {projectUserStatistics && projectUserStatistics.ageGroups && (
            <PieChartComponent
              data={[
                { name: '<6', value: projectUserStatistics.ageGroups.under6 },
                { name: '7 - 12', value: projectUserStatistics.ageGroups.age7to12 },
                { name: '13 - 18', value: projectUserStatistics.ageGroups.age13to18 },
                { name: '19 - 24', value: projectUserStatistics.ageGroups.age19to24 },
              ]}
            />
          )}
        </RowCenteredWithGap>
        <h2>Izvorisni sustav korisnika</h2>
        {projectUserStatistics && (
          <TinyBarChartsComponent
            data={[
              {
                name: `Korisnik sustava CZSS`,
                sustav: projectUserStatistics.sourceSystems.czss,
              },
              {
                name: `Korisnik sustava Obiteljski centar`,
                sustav: projectUserStatistics.sourceSystems.obiteljskicentar,
              },
            ]}
            color="#82ca9d"
          />
        )}

        <h2>Statistika korisnika po aktivnostima</h2>
        {projectUserStatistics && (
          <BarChartComponent
            data={[
              {
                name: 'Aktivnosti koje se izvrsavaju',
                'Ukupno aktivnosti': projectUserStatistics.totalActivities,
                Aktivnost: projectUserStatistics.activeActivities,
              },
              {
                name: 'Aktivnosti na cekanju',
                'Ukupno aktivnosti': projectUserStatistics.totalActivities,
                Aktivnost: projectUserStatistics.pendingActivities,
              },
              {
                name: 'Aktivnosti koje su se prestale izvrsavati',
                'Ukupno aktivnosti': projectUserStatistics.totalActivities,
                Aktivnost: projectUserStatistics.inactiveActivities,
              },
            ]}
          />
        )}

        <h2>Statistika korisnika po pravu upisa</h2>
        {projectUserStatistics && (
          <TinyBarChartsComponent
            data={[
              {
                name: `Direktni upis`,
                sustav: projectUserStatistics.protectionTypes.zmn,
              },
              {
                name: `Preporuka`,
                sustav: projectUserStatistics.protectionTypes.preporuka,
              },
              {
                name: `Udomitelji`,
                sustav: projectUserStatistics.protectionTypes.udomiteljstvo,
              },
            ]}
            color="#004279"
          />
        )}
        <h1>
          Statistika suradnika {schoolYear ? schoolYear?.startYear : ''} / {schoolYear ? schoolYear?.endYear : ''}
        </h1>
        <RowCenteredWithGap>
          {associateStatistics && (
            <SmallBanner text="Ukupno suradnika" count={associateStatistics[0]?.totalAssociates} />
          )}
          {projectUserStatistics && (
            <SmallBanner text="Ukupno aktivnosti" count={projectUserStatistics?.totalActivities} />
          )}
        </RowCenteredWithGap>
        <h2>Statistika suradnika po kategorijama</h2>
        {associateStatistics && <ResponsiveTableComponent data={associateStatistics} />}
      </CenterContent>
    </PageContainer>
  );
};
