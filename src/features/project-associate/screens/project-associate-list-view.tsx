import { useTranslation } from 'react-i18next';

import { ListScreen, useListScreen } from '../../shell';
import { ProjectAssociateTable } from '../components/project-associate-table.tsx';
import { useProjectAssociates } from '../hooks/use-project-associates.ts';

export function ProjectAssociateListView() {
  const { t } = useTranslation();
  const { items, list } = useListScreen(useProjectAssociates);

  return (
    <ListScreen
      headerText={t('Manage associates')}
      title={t('Associates list')}
      addLabel={t('Add associate')}
      addTo="project-associates/new"
      list={list}
    >
      <ProjectAssociateTable associates={items} />
    </ListScreen>
  );
}
