import { useTranslation } from 'react-i18next';

import { DashboardContainer, RouteFlyout } from '../../shell';
import { CategoriesPage } from './categories-page.tsx';
import { ManageCategory } from './manage-category.tsx';

export function CategoriesContainer() {
  const { t } = useTranslation();
  return (
    <DashboardContainer>
      <CategoriesPage />
      <RouteFlyout
        routes={[
          { pattern: '/:startYear/categories/new', title: t('Add category'), Component: ManageCategory },
          { pattern: '/:startYear/categories/:categoryId/edit', title: t('Edit category'), Component: ManageCategory },
        ]}
      />
    </DashboardContainer>
  );
}
