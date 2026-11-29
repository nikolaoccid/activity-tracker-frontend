import { useTranslation } from 'react-i18next';

import { RouteFlyout } from '../../shell';
import { AddEditRequestView } from '../screens/add-edit-request-view.tsx';
import { EditUserOnActivity } from '../screens/edit-user-on-activity.tsx';
import { ManageProjectUserView } from '../screens/manage-project-user-view.tsx';

const users = '/:startYear/users/:userId';
const userUrl = ({ startYear, userId }: Record<string, string | undefined>) => `/${startYear}/users/${userId}`;

/** Edit forms that open as a sheet over the user page: one level, always closing back to the page. */
export function UserPageFlyouts() {
  const { t } = useTranslation();
  return (
    <RouteFlyout
      routes={[
        { pattern: `${users}/edit`, title: t('Edit details'), Component: ManageProjectUserView, closeTo: userUrl },
        {
          pattern: `${users}/activities/:activityId/edit`,
          title: t('Edit activity'),
          Component: EditUserOnActivity,
          closeTo: userUrl,
        },
        {
          pattern: `${users}/activities/:activityId/request/new`,
          title: t('Add request'),
          Component: AddEditRequestView,
          closeTo: userUrl,
        },
        {
          pattern: `${users}/activities/:activityId/request/:requestId/edit`,
          title: t('Edit request'),
          Component: AddEditRequestView,
          closeTo: userUrl,
        },
      ]}
    />
  );
}
