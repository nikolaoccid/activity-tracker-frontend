import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { ProfileContainer, Row } from '../../../shared/ui/profile.tsx';
import { ProfileTitle } from '../../../shared/ui/profile-title.tsx';
import { SectionHeader } from '../../../shared/ui/section-header.tsx';
import { ActivityDetails } from '../components/activity-details.tsx';
import { RequestTable } from '../components/request-table.tsx';
import { useActivityEnrollments } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { splitRequests, useDeleteUserRequest, useUserRequests } from '../hooks/use-user-requests.ts';

/** One user's attendance of one activity, with the purchase requests made for it. */
export function ActivityView() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { activityId } = useParams();
  const { schoolYear, user, enrollment } = useUserEnrollment();
  const { data: attendances } = useActivityEnrollments(enrollment?.id);
  const { data: requests } = useUserRequests(enrollment?.id);
  const { mutate: deleteRequest } = useDeleteUserRequest();

  const attendance = attendances?.find((a) => a.id === parseInt(activityId ?? '0'));
  const activityRequests = splitRequests(requests).activityRequests.filter(
    (request) => request.studentOnActivityId === parseInt(activityId ?? '0'),
  );
  const activityUrl = `/${schoolYear?.startYear}/users/${user?.id}/activities/${activityId}`;

  if (user === undefined) return null;
  return (
    <ProfileContainer>
      <ProfileTitle
        title={
          <h2>
            {user.childName} {user.childSurname} - {attendance?.activity?.activityName}
          </h2>
        }
        status={attendance?.activityStatus ?? 'inactive'}
        onEdit={() => navigate(`/${schoolYear?.startYear ?? 0}/users/${user.id}/activities/${attendance?.id}/edit`)}
      />
      <Row>
        <ActivityDetails user={user} enrollment={attendance} />
      </Row>
      <SectionHeader
        title={t('Requests')}
        addLabel={t('Add')}
        onAdd={() => navigate(`${activityUrl}/request/new`)}
        addDisabled={attendance?.activityStatus === 'inactive'}
      />
      {activityRequests.length > 0 && (
        <RequestTable
          requests={activityRequests}
          onEdit={(requestId) => navigate(`${activityUrl}/request/${requestId}/edit`)}
          onDelete={(requestId) => deleteRequest(requestId)}
        />
      )}
    </ProfileContainer>
  );
}
