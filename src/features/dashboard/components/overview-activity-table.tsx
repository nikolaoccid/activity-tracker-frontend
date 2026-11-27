import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { HeaderData, Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';

export function OverviewActivityTable({ data }: { data: ProjectAssociatesStatisticsResponse[] }) {
  const numberOfRows = 10;
  const filteredData = data.slice(0, numberOfRows);
  const { t } = useTranslation();
  return (
    <TableContainer>
      <Table stackOnMobile>
        <thead>
          <tr>
            <th></th>
            <th></th>
            <HeaderData>{t('Associates in category')}</HeaderData>
            <HeaderData>{t('Users in category')}</HeaderData>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(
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
                  <TableData centered label={t('Users in category')}>
                    {category.totalUsersPerCategory}
                  </TableData>
                </TableRow>
              ),
          )}
        </tbody>
      </Table>
    </TableContainer>
  );
}
