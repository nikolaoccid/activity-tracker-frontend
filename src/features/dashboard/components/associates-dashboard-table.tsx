import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { HeaderData, Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';

export function AssociatesDashboardTable({ data }: { data: ProjectAssociatesStatisticsResponse[] }) {
  const { t } = useTranslation();
  return (
    <TableContainer>
      <Table stackOnMobile>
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
                    <TableData>{category.categoryName}</TableData>
                    <TableData centered label={t('Associates in category')}>
                      {category.totalAssociatesPerCategory}
                    </TableData>
                    <TableData centered label={t('Free activities')}>
                      {category.totalFreeActivities}
                    </TableData>
                    <TableData centered label={t('Paid activities')}>
                      {category.totalPaidActivities}
                    </TableData>
                    <TableData centered label={t('Total users')}>
                      {category.totalUsersPerCategory}
                    </TableData>
                    <TableData centered label={t('Users on free activities')}>
                      {category.usersAttendingFreeActivities}
                    </TableData>
                    <TableData centered label={t('Users on paid activities')}>
                      {category.usersAttendingPaidActivities}
                    </TableData>
                  </TableRow>
                ),
            )}
        </tbody>
      </Table>
    </TableContainer>
  );
}
