import { Navigate } from 'react-router-dom';
import { ClockLoader } from 'react-spinners';

import { FlexRowContainer as PageContainer } from '../../../shared/ui/common-styles.ts';
import { ErrorState } from '../../../shared/ui/error-state.tsx';
import { HalfScreenHero } from '../../../shared/ui/half-screen-hero.tsx';
import { HeaderTextWithSubtext } from '../../../shared/ui/header-text-with-subtext.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { ComponentContent } from '../components/content.tsx';
import { useSchoolYears } from '../hooks/use-school-years.ts';

export function ChooseSchoolYear() {
  const { data: schoolYears, isLoading, error, refetch } = useSchoolYears();

  if (isLoading) {
    return <Spinner SpinnerComponent={ClockLoader} color={colors.blue500} />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  if (!schoolYears || schoolYears.items.length === 0) {
    return <Navigate to="/school-year/new" />;
  }
  return (
    <PageContainer as="main">
      <HalfScreenHero />

      <ComponentContent
        header={
          <HeaderTextWithSubtext
            title={'Choose the academic year'}
            subtext={'Select the academic year you wish to administer'}
          />
        }
        schoolYears={schoolYears}
      />
    </PageContainer>
  );
}
