import { useTranslation } from 'react-i18next';
import { BiSolidCategoryAlt } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';

import { useSchoolYears, useSelectedSchoolYear } from '../../school-year';
import { ListScreen, useListState } from '../../shell';
import { SchoolYearsTable } from '../components/school-years-table.tsx';

export function SchoolYearsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { page, setPage, query, search } = useListState();
  const schoolYearsQuery = useSchoolYears(page, query);
  const schoolYears = schoolYearsQuery.data;

  return (
    <ListScreen
      headerText={t('Manage academic years')}
      title={t('Academic years list')}
      addLabel={t('Add new academic year')}
      addIcon={BiSolidCategoryAlt}
      onAdd={() => navigate(`/${schoolYear?.startYear}/school-years/new`)}
      onSearch={search}
      totalItems={schoolYears?.meta.totalItems}
      totalPages={schoolYears?.meta.totalPages}
      currentPage={page}
      onPageChange={setPage}
      query={schoolYearsQuery}
    >
      <SchoolYearsTable schoolYears={schoolYears?.items ?? []} />
    </ListScreen>
  );
}
