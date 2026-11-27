import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { ClockLoader } from 'react-spinners';

import { StudentOnActivity } from '../../../shared/api';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { useRemoveActivityEnrollment } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';

export const TableContainer = styled.div`
  height: 100%;
  width: 100%;
  padding: 10px 25px 0 25px;
  overflow-x: auto;
`;
export const TableRow = styled.tr`
  &:hover {
    background-color: #faf9f9;
    border-radius: 10px;
    cursor: pointer;
  }
`;
export const TableData = styled.td`
  padding-top: 10px;
  text-align: center;
`;
export const Table = styled.table`
  font-family: Axiforma;
  font-size: 14px;
  color: #696969;
  font-weight: normal;
`;
export const Icon = styled.td`
  width: 2%;
  padding-top: 10px;
  padding-right: 10px;
  white-space: nowrap;
  gap: 12px;
`;
export const HeaderData = styled.th`
  font-weight: bold;
  text-wrap: normal;
  word-wrap: break-word;
`;
export function UserActivityTable({ activities }: { activities: StudentOnActivity[] | undefined }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { schoolYear, user: projectUser, enrollment: studentOnSchoolYear, isLoading } = useUserEnrollment();
  const { mutate: removeActivityEnrollment } = useRemoveActivityEnrollment();

  const onRowClick = (activity: StudentOnActivity) => {
    if (studentOnSchoolYear && studentOnSchoolYear.status !== 'inactive') {
      navigate(`/${schoolYear?.startYear}/users/${projectUser?.id}/activities/${activity.id}`);
    }
  };

  if (!activities) {
    return null;
  }

  if (isLoading) {
    return <Spinner SpinnerComponent={ClockLoader} color="#2196f3" />;
  }

  return (
    <TableContainer>
      <Table>
        <thead>
          <tr>
            <td></td>
            <HeaderData>{t('Activity')}</HeaderData>
            <HeaderData>{t('Club')}</HeaderData>
            <HeaderData>{t('Price')}</HeaderData>
            <HeaderData>{t('Activity cost')}</HeaderData>
            <HeaderData>{t('Enrollment date')}</HeaderData>
            <HeaderData>{t('Withdrawal date')}</HeaderData>
          </tr>
        </thead>
        <tbody>
          {activities &&
            activities.map((activity) => (
              <TableRow key={activity.id}>
                <Icon onClick={() => onRowClick(activity)}>
                  <GoDotFill size={18} color={activity.activityStatus === 'active' ? 'green' : 'red'} />
                </Icon>
                <TableData onClick={() => onRowClick(activity)}>{activity?.activity?.activityName}</TableData>
                <TableData onClick={() => onRowClick(activity)}>
                  {activity?.activity?.projectAssociate?.clubName}
                </TableData>
                <TableData onClick={() => onRowClick(activity)}>
                  {activity?.activity.activityPrice > 0 ? activity?.activity.activityPrice + 'EUR' : t('Free')}
                </TableData>
                <TableData onClick={() => onRowClick(activity)}>
                  {activity?.actualActivityCost > 0 ? activity.actualActivityCost + 'EUR' : t('Free')}
                </TableData>
                <TableData onClick={() => onRowClick(activity)}>
                  {croatianDateFormat(activity?.enrollmentDate ?? activity?.createdAt)}
                </TableData>
                <TableData>{croatianDateFormat(activity?.unenrollmentDate, true)}</TableData>
                <Icon>
                  <MdDelete
                    size={18}
                    color={'#00193f'}
                    onClick={() =>
                      studentOnSchoolYear?.status === 'active' ? removeActivityEnrollment(activity.id) : undefined
                    }
                    style={{ margin: '10px' }}
                  />
                </Icon>
              </TableRow>
            ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
