import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import {
  HeaderData,
  Icon,
  Table,
  TableContainer,
  TableData,
  TableDataLeft,
  TableRow,
} from '../../../shared/ui/table.tsx';

export function AssociatesDashboardTable({ data }: { data: ProjectAssociatesStatisticsResponse[] }) {
  const { t } = useTranslation();
  return (
    <TableContainer>
      <Table>
        <thead>
          <tr>
            <td></td>
            <td></td>
            <HeaderData>{t('Associates in category')}</HeaderData>
            <HeaderData>{t('Free activities')}</HeaderData>
            <HeaderData>{t('Paid activities')}</HeaderData>
            <HeaderData>{t('Total users')}</HeaderData>
            <HeaderData>{t('Users on free activities')}</HeaderData>
            <HeaderData>{t('Users on paid activities')}</HeaderData>
          </tr>
        </thead>
        <tbody>
          {data &&
            data.map(
              (category, i) =>
                category.totalAssociatesPerCategory > 0 && (
                  <TableRow key={i}>
                    <Icon>
                      <GoDotFill size={18} color={'#00193f'} />
                    </Icon>
                    <TableDataLeft>{category.categoryName}</TableDataLeft>
                    <TableData centered>{category.totalAssociatesPerCategory}</TableData>
                    <TableData centered>{category.totalFreeActivities}</TableData>
                    <TableData centered>{category.totalPaidActivities}</TableData>
                    <TableData centered>{category.totalUsersPerCategory}</TableData>
                    <TableData centered>{category.usersAttendingFreeActivities}</TableData>
                    <TableData centered>{category.usersAttendingPaidActivities}</TableData>
                  </TableRow>
                ),
            )}
        </tbody>
      </Table>
    </TableContainer>
  );
}
