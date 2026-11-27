import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { useSelectedSchoolYear } from '../../school-year';
import { ListScreen, useListState } from '../../shell';
import { ProjectAssociateTable } from '../components/project-associate-table.tsx';
import { useProjectAssociates } from '../hooks/use-project-associates.ts';

export function ProjectAssociateListView() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: schoolYear } = useSelectedSchoolYear();
  const { page, setPage, query, search } = useListState();
  const { data: associates } = useProjectAssociates(page, query);

  return (
    <ListScreen
      headerText={t('Manage associates')}
      title={t('Associates list')}
      addLabel={t('Add associate')}
      onAdd={() => navigate(`/${schoolYear?.startYear}/project-associates/new`)}
      onSearch={search}
      totalItems={associates?.meta.totalItems}
      totalPages={associates?.meta.totalPages}
      currentPage={page}
      onPageChange={setPage}
    >
      <ProjectAssociateTable associates={associates?.items ?? []} />
    </ListScreen>
  );
}
