import { useTranslation } from 'react-i18next';
import { BiSolidCategoryAlt } from 'react-icons/bi';

import { ListScreen, useListScreen } from '../../shell';
import { CategoriesTable } from '../components/categories-table.tsx';
import { useCategories } from '../hooks/use-categories.ts';

export function CategoriesPage() {
  const { t } = useTranslation();
  const { items, list } = useListScreen(useCategories);

  return (
    <ListScreen
      headerText={t('Manage categories')}
      title={t('Categories list')}
      addLabel={t('Add category')}
      addIcon={BiSolidCategoryAlt}
      addTo="categories/new"
      list={list}
    >
      <CategoriesTable categories={items} />
    </ListScreen>
  );
}
