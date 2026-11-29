import { useTranslation } from 'react-i18next';

import { ManageActivity } from '../../activity';
import { RouteFlyout } from '../../shell';
import { ManageProjectAssociate } from '../screens/manage-project-associate.tsx';

const base = '/:startYear/project-associates/:projectAssociateId';
const page = ({ startYear, projectAssociateId }: Record<string, string | undefined>) =>
  `/${startYear}/project-associates/${projectAssociateId}`;

/** Edit forms that open as a sheet over a club's page and close back to it. */
export function AssociatePageFlyouts() {
  const { t } = useTranslation();
  return (
    <RouteFlyout
      routes={[
        { pattern: `${base}/edit`, title: t('Edit details'), Component: ManageProjectAssociate, closeTo: page },
        { pattern: `${base}/activities/new`, title: t('Add activity'), Component: ManageActivity, closeTo: page },
        {
          pattern: `${base}/activities/:activityId/edit`,
          title: t('Edit activity'),
          Component: ManageActivity,
          closeTo: page,
        },
      ]}
    />
  );
}
