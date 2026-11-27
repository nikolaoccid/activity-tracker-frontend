import { useTranslation } from 'react-i18next';
import { BiSolidCategoryAlt } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';

import { useSelectedSchoolYear } from '../../school-year';
import { ListScreen, useListState } from '../../shell';
import { CategoriesTable } from '../components/categories-table.tsx';
import { useCategories } from '../hooks/use-categories.ts';

export function CategoriesPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { page, setPage, query, search } = useListState();
  const categoriesQuery = useCategories(page, query);
  const categories = categoriesQuery.data;

  return (
    <ListScreen
      headerText={t('Manage categories')}
      title={t('Categories list')}
      addLabel={t('Add category')}
      addIcon={BiSolidCategoryAlt}
      onAdd={() => navigate(`/${schoolYear?.startYear}/categories/new`)}
      onSearch={search}
      totalItems={categories?.meta.totalItems}
      totalPages={categories?.meta.totalPages}
      currentPage={page}
      onPageChange={setPage}
      query={categoriesQuery}
    >
      <CategoriesTable categories={categories?.items ?? []} />
    </ListScreen>
  );
}
