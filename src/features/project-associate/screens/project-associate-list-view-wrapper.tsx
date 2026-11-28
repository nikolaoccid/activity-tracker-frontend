import { useTranslation } from 'react-i18next';

import { ManageActivity } from '../../activity';
import { DashboardContainer, RouteFlyout } from '../../shell';
import { ManageProjectAssociate } from './manage-project-associate.tsx';
import { ProjectAssociateListView } from './project-associate-list-view.tsx';
import { ProjectAssociateView } from './project-associate-view.tsx';

const base = '/:startYear/project-associates';
const profile = ({ startYear, projectAssociateId }: Record<string, string | undefined>) =>
  `/${startYear}/project-associates/${projectAssociateId ?? ''}`;

export function ProjectAssociateListViewWrapper() {
  const { t } = useTranslation();
  return (
    <DashboardContainer>
      <ProjectAssociateListView />
      <RouteFlyout
        routes={[
          {
            pattern: `${base}/:projectAssociateId/activities/new`,
            title: t('Manage activity'),
            Component: ManageActivity,
            closeTo: profile,
          },
          {
            pattern: `${base}/:projectAssociateId/activities/:activityId/edit`,
            title: t('Manage activity'),
            Component: ManageActivity,
            closeTo: profile,
          },
          { pattern: `${base}/new`, title: t('Edit associate'), Component: ManageProjectAssociate, closeTo: profile },
          {
            pattern: `${base}/:projectAssociateId/edit`,
            title: t('Edit associate'),
            Component: ManageProjectAssociate,
            closeTo: profile,
          },
          {
            pattern: `${base}/:projectAssociateId`,
            title: t('Associate profile'),
            Component: ProjectAssociateView,
            closeTo: ({ startYear }) => `/${startYear}/project-associates`,
          },
        ]}
      />
    </DashboardContainer>
  );
}
