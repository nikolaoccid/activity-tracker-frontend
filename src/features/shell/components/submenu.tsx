import { useTranslation } from 'react-i18next';
import { BounceLoader } from 'react-spinners';

import { BackButton } from '../../../shared/ui/back-button.tsx';
import { CenterContent, PageContainer, ProfileSubmenu } from '../../../shared/ui/common-styles.ts';
import { colors } from '../../../shared/ui/theme.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { Column, DashboardNavLink } from './nav-link.tsx';

export function Submenu() {
  const { t } = useTranslation();
  const { data: schoolYear, isLoading: isLoadingSchoolYear } = useSelectedSchoolYear();
  if (isLoadingSchoolYear) {
    return (
      <PageContainer>
        <CenterContent>
          <BounceLoader color={colors.blue500} />
        </CenterContent>
      </PageContainer>
    );
  }
  return (
    <ProfileSubmenu>
      <BackButton />

      {schoolYear && (
        <Column>
          <DashboardNavLink to={`/${schoolYear.startYear}`}>
            {t('Academic year')}: {schoolYear.startYear}/{schoolYear.endYear}
          </DashboardNavLink>

          <DashboardNavLink to="/school-year">{t('Change the academic year')}</DashboardNavLink>
        </Column>
      )}
    </ProfileSubmenu>
  );
}
