import { useTranslation } from 'react-i18next';

import { RouteFlyout } from '../../shell';
import { ActivityView } from '../screens/activity-view.tsx';
import { AddEditRequestView } from '../screens/add-edit-request-view.tsx';
import { EditUserOnActivity } from '../screens/edit-user-on-activity.tsx';
import { EnrollStudentOnSchoolYear } from '../screens/enroll-student-on-school-year.tsx';
import { ManageProjectUserView } from '../screens/manage-project-user-view.tsx';
import { ManageStudentOnActivityContainer } from '../screens/manage-student-on-activity-container.tsx';
import { UserView } from '../screens/user-view.tsx';

const users = '/:startYear/users';
const userUrl = ({ startYear, userId }: Record<string, string | undefined>) => `/${startYear}/users/${userId}`;
const activityUrl = ({ startYear, userId, activityId }: Record<string, string | undefined>) =>
  `/${startYear}/users/${userId}/activities/${activityId}`;

/** The user list opens one flyout per detail URL. Order matters: the first matching pattern wins. */
export function ProjectUserFlyouts() {
  const { t } = useTranslation();
  return (
    <RouteFlyout
      routes={[
        {
          pattern: `${users}/new`,
          title: t('User profile'),
          Component: ManageProjectUserView,
          closeTo: ({ startYear }) => `/${startYear}/users/`,
        },
        {
          pattern: `${users}/:userId/edit`,
          title: t('User profile'),
          Component: ManageProjectUserView,
          closeTo: userUrl,
        },
        {
          pattern: `${users}/:userId/activities/new`,
          title: t('Enroll user on activity'),
          Component: ManageStudentOnActivityContainer,
          width: '50vw',
          closeTo: userUrl,
        },
        {
          pattern: `${users}/:userId/enroll`,
          title: t('Enroll user on the academic year'),
          Component: EnrollStudentOnSchoolYear,
          closeTo: userUrl,
        },
        {
          pattern: users + '/:userId',
          title: t('User profile'),
          Component: UserView,
          width: '65vw',
          closeTo: ({ startYear }) => `/${startYear}/users`,
        },
        {
          pattern: `${users}/:userId/activities/:activityId/edit`,
          title: t('Edit user on activity'),
          Component: EditUserOnActivity,
          closeTo: activityUrl,
        },
        {
          pattern: `${users}/:userId/activities/:activityId`,
          title: t('Manage activity'),
          Component: ActivityView,
          width: '50vw',
          closeTo: userUrl,
        },
        {
          pattern: `${users}/:userId/activities/:activityId/request/:requestId/edit`,
          title: t('Edit request'),
          Component: AddEditRequestView,
          closeTo: activityUrl,
        },
        {
          pattern: `${users}/:userId/activities/:activityId/request/new`,
          title: t('Edit request'),
          Component: AddEditRequestView,
          closeTo: activityUrl,
        },
      ]}
    />
  );
}
