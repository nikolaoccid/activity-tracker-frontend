import { useTranslation } from 'react-i18next';
import { BiSolidCategoryAlt } from 'react-icons/bi';

import { useSchoolYears } from '../../school-year';
import { ListScreen, useListScreen } from '../../shell';
import { SchoolYearsTable } from '../components/school-years-table.tsx';

export function SchoolYearsPage() {
  const { t } = useTranslation();
  const { items, list } = useListScreen(useSchoolYears);

  return (
    <ListScreen
      headerText={t('Manage academic years')}
      title={t('Academic years list')}
      addLabel={t('Add new academic year')}
      addIcon={BiSolidCategoryAlt}
      addTo="school-years/new"
      list={list}
    >
      <SchoolYearsTable schoolYears={items} />
    </ListScreen>
  );
}
