import { useTranslation } from 'react-i18next';

import { DashboardContainer, RouteFlyout } from '../../shell';
import { ManageProjectAssociate } from './manage-project-associate.tsx';
import { ProjectAssociateListView } from './project-associate-list-view.tsx';

/** The associates list; "Add associate" opens its form as a sheet over the list. A club's own page is `AssociatePage`. */
export function ProjectAssociateListViewWrapper() {
  const { t } = useTranslation();
  return (
    <DashboardContainer>
      <ProjectAssociateListView />
      <RouteFlyout
        routes={[
          {
            pattern: '/:startYear/project-associates/new',
            title: t('Add associate'),
            Component: ManageProjectAssociate,
            closeTo: ({ startYear }) => `/${startYear}/project-associates`,
          },
        ]}
      />
    </DashboardContainer>
  );
}
