import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';

import { ActivityDetailResponse } from '../../../shared/api';
import { Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { formatPrice } from '../../../shared/utils/format-price.ts';
export function StudentOnActivityTable({
  activities,
  onActivityClick,
}: {
  activities: ActivityDetailResponse[] | undefined;
  onActivityClick: (activity: ActivityDetailResponse) => void;
}) {
  const { t } = useTranslation();
  return (
    <TableContainer padded>
      <Table fullWidth stackOnMobile>
        <tbody>
          {activities && activities.length !== 0 ? (
            activities.map((item) => (
              <TableRow clickable key={item.id} onClick={() => onActivityClick(item)}>
                <Icon>
                  <GoDotFill size={18} color={colors.navy800} />
                </Icon>
                <TableData>{item.projectAssociate.clubName}</TableData>
                <TableData label={t('Activity')}>{item.activityName}</TableData>
                <TableData label={t('Price')}>{formatPrice(item.activityPrice, t('Free'), '€')}</TableData>
              </TableRow>
            ))
          ) : (
            <tr>
              <TableData>{t('No available activities')}</TableData>
            </tr>
          )}
        </tbody>
      </Table>
    </TableContainer>
  );
}
