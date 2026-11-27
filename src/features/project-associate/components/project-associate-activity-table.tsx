import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';
import { useNavigate, useParams } from 'react-router-dom';
import { ClockLoader } from 'react-spinners';

import { Activity } from '../../../shared/api';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { useDeleteActivity } from '../../activity';

export function ProjectAssociateActivityTable({ activities }: { activities: Activity[] | undefined }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear, projectAssociateId } = useParams();
  const { mutate: deleteActivity } = useDeleteActivity();
  const onRowClick = (activity: Activity) =>
    navigate(`/${startYear}/project-associates/${projectAssociateId}/activities/${activity?.id}/edit`);

  if (!activities) {
    return <Spinner SpinnerComponent={ClockLoader} color={'#2196f3'} />;
  }

  return (
    <TableContainer padded>
      <Table>
        <tbody>
          {activities.map((activity) => (
            <TableRow clickable key={activity.id}>
              <Icon onClick={() => onRowClick(activity)}>
                <GoDotFill
                  size={18}
                  color={
                    activity.activityStatus === 'active'
                      ? 'green'
                      : activity.activityStatus === 'inactive'
                      ? 'red'
                      : '#ece61b'
                  }
                />
              </Icon>
              <TableData onClick={() => onRowClick(activity)}>{activity?.activityName}</TableData>
              <TableData onClick={() => onRowClick(activity)}>{activity?.projectAssociate?.clubName}</TableData>
              <TableData onClick={() => onRowClick(activity)}>
                {activity.activityPrice > 0 ? activity.activityPrice + 'EUR' : t('Free')}
              </TableData>
              <Icon>
                <IconButton
                  icon={MdDelete}
                  label={t('Delete')}
                  onClick={() => deleteActivity(activity.id)}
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
