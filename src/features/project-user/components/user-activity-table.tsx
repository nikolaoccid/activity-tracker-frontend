import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { ClockLoader } from 'react-spinners';

import { StudentOnActivityDetailResponse } from '../../../shared/api';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { HeaderData, Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { formatPrice } from '../../../shared/utils/format-price.ts';
import { useRemoveActivityEnrollment } from '../hooks/use-activity-enrollments.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';

export function UserActivityTable({ activities }: { activities: StudentOnActivityDetailResponse[] | undefined }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { schoolYear, user: projectUser, enrollment: studentOnSchoolYear, isLoading } = useUserEnrollment();
  const { mutate: removeActivityEnrollment } = useRemoveActivityEnrollment();

  const onRowClick = (activity: StudentOnActivityDetailResponse) => {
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
    <TableContainer padded>
      <Table stackOnMobile>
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
              <TableRow clickable key={activity.id}>
                <Icon onClick={() => onRowClick(activity)}>
                  <GoDotFill size={18} color={activity.activityStatus === 'active' ? 'green' : 'red'} />
                </Icon>
                <TableData centered onClick={() => onRowClick(activity)}>
                  {activity?.activity?.activityName}
                </TableData>
                <TableData centered label={t('Club')} onClick={() => onRowClick(activity)}>
                  {activity?.activity?.projectAssociate?.clubName}
                </TableData>
                <TableData centered label={t('Price')} onClick={() => onRowClick(activity)}>
                  {formatPrice(activity?.activity.activityPrice, t('Free'))}
                </TableData>
                <TableData centered label={t('Activity cost')} onClick={() => onRowClick(activity)}>
                  {formatPrice(activity?.actualActivityCost, t('Free'))}
                </TableData>
                <TableData centered label={t('Enrollment date')} onClick={() => onRowClick(activity)}>
                  {croatianDateFormat(activity?.enrollmentDate ?? activity?.createdAt)}
                </TableData>
                <TableData centered label={t('Withdrawal date')}>
                  {croatianDateFormat(activity?.unenrollmentDate, true)}
                </TableData>
                <Icon>
                  <IconButton
                    icon={MdDelete}
                    label={t('Delete')}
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
