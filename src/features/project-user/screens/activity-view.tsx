import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdDelete, MdEdit } from 'react-icons/md';
import { useNavigate, useParams } from 'react-router-dom';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import {
  CenterContainer,
  HeaderContainer,
  HeaderWithShadow,
  Label,
  ProfileContainer,
  ProfileItem,
  RightContainer,
  Row,
  Section,
  Value,
} from '../../../shared/ui/profile.tsx';
import { Status } from '../../../shared/ui/status.tsx';
import { HeaderData, Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { PanelTitle } from '../../../shared/ui/typography.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { useActivityEnrollments } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { splitRequests, useDeleteUserRequest, useUserRequests } from '../hooks/use-user-requests.ts';

const ActivitySection = styled(Section)`
  height: auto;
`;

export function ActivityView() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { activityId } = useParams();
  const { schoolYear, user: projectUser, enrollment: studentOnSchoolYear } = useUserEnrollment();
  const { data: studentOnActivities } = useActivityEnrollments(studentOnSchoolYear?.id);
  const { data: requests } = useUserRequests(studentOnSchoolYear?.id);
  const { activityRequests } = splitRequests(requests);
  const { mutate: deleteRequest } = useDeleteUserRequest();
  const studentOnActivity = studentOnActivities?.find((soa) => soa.id === parseInt(activityId ?? '0'));

  const editRequest = (requestId: number) =>
    navigate(`/${schoolYear?.startYear}/users/${projectUser?.id}/activities/${activityId}/request/${requestId}/edit`);
  const getRequestColor = (status: 'approved' | 'pending' | 'rejected') =>
    status === 'approved' ? 'green' : status === 'rejected' ? 'red' : 'yellow';

  return (
    projectUser !== undefined && (
      <ProfileContainer>
        <Row>
          <HeaderContainer>
            <h2>
              {projectUser.childName} {projectUser.childSurname} - {studentOnActivity?.activity?.activityName}
            </h2>
            <Status status={(studentOnActivity && studentOnActivity.activityStatus) ?? 'inactive'}></Status>
          </HeaderContainer>
          <IconButton
            icon={MdEdit}
            label={t('Edit')}
            onClick={() => {
              navigate(
                `/${
                  schoolYear ? schoolYear.startYear : 0
                }/users/${projectUser?.id}/activities/${studentOnActivity?.id}/edit`,
              );
            }}
            style={{ marginRight: '25px' }}
          />
        </Row>

        <Row>
          <ActivitySection current={true}>
            <ProfileItem>
              <Label>{t('Associate')}</Label>
              <Value>
                {studentOnActivity?.activity?.projectAssociate?.clubName} - {studentOnActivity?.activity?.activityName}
              </Value>
            </ProfileItem>

            <ProfileItem>
              <Label>{t('User')}</Label>
              <Value>
                {projectUser.childName} {projectUser.childSurname}
              </Value>
            </ProfileItem>
            <ProfileItem>
              <Label>{t('Actual activity price (EUR)')}</Label>
              <Value>
                {studentOnActivity?.actualActivityCost ? studentOnActivity?.actualActivityCost + 'EUR' : t('Free')}
              </Value>
            </ProfileItem>
            <ProfileItem>
              <Label>{t('Full activity price')}</Label>
              <Value>
                {studentOnActivity?.activity?.activityPrice
                  ? studentOnActivity?.activity?.activityPrice + 'EUR'
                  : t('Free')}
              </Value>
            </ProfileItem>
            <ProfileItem>
              <Label>{t('Enrollment date')}</Label>
              <Value>{croatianDateFormat(studentOnActivity?.enrollmentDate, true)}</Value>
            </ProfileItem>
            <ProfileItem>
              <Label>{t('Withdrawal date')}</Label>
              <Value>{croatianDateFormat(studentOnActivity?.unenrollmentDate, true)}</Value>
            </ProfileItem>
          </ActivitySection>
        </Row>

        <HeaderWithShadow>
          <HeaderContainer>
            <CenterContainer>
              <PanelTitle>{t('Requests')}</PanelTitle>
            </CenterContainer>

            <RightContainer>
              <AddNewButton
                text={t('Add')}
                onClick={() =>
                  navigate(`/${schoolYear?.startYear}/users/${projectUser?.id}/activities/${activityId}/request/new`)
                }
                disabled={studentOnActivity?.activityStatus === 'inactive'}
              />
            </RightContainer>
          </HeaderContainer>
        </HeaderWithShadow>
        {activityRequests.filter((request) => request.studentOnActivityId === parseInt(activityId ?? '0')).length >
          0 && (
          <TableContainer padded>
            <Table stackOnMobile>
              <thead>
                <TableRow>
                  <td />
                  <HeaderData>{t('Title')}</HeaderData>
                  <HeaderData>{t('Store Info')}</HeaderData>
                  <HeaderData>{t('Description')}</HeaderData>
                  <HeaderData>{t('Quantity')}</HeaderData>
                  <HeaderData>{t('Cost Per Unit')}</HeaderData>
                </TableRow>
              </thead>
              <tbody>
                {activityRequests
                  .filter((request) => request.studentOnActivityId === parseInt(activityId ?? '0'))
                  .map((request) => (
                    <TableRow clickable key={request.id}>
                      <Icon onClick={() => editRequest(request.id)}>
                        <GoDotFill size={18} color={getRequestColor(request.userRequestStatus)} />
                      </Icon>
                      <TableData centered onClick={() => editRequest(request.id)}>
                        {request.userRequestTitle}
                      </TableData>
                      <TableData centered label={t('Store Info')} onClick={() => editRequest(request.id)}>
                        {request.userRequestStoreInfo}
                      </TableData>
                      <TableData centered label={t('Description')} onClick={() => editRequest(request.id)}>
                        {request.userRequestDescription}
                      </TableData>
                      <TableData centered label={t('Quantity')} onClick={() => editRequest(request.id)}>
                        {request.userRequestQuantity}
                      </TableData>
                      <TableData centered label={t('Cost Per Unit')} onClick={() => editRequest(request.id)}>
                        {request.userRequestCostPerUnit}
                      </TableData>
                      <Icon>
                        <IconButton
                          icon={MdDelete}
                          label={t('Delete')}
                          onClick={() => deleteRequest(request.id)}
                          style={{ margin: '10px' }}
                        />
                      </Icon>
                    </TableRow>
                  ))}
              </tbody>
            </Table>
          </TableContainer>
        )}
      </ProfileContainer>
    )
  );
}
