import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { HeaderData, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';

const ZebraRow = styled(TableRow)`
  color: #252424;
  @media (min-width: 901px) {
    &:nth-of-type(even) {
      background-color: #f39e21;
    }
  }
`;

/** Per-category counts on the legacy statistics page. */
const ResponsiveTableComponent = ({ data }: { data: ProjectAssociatesStatisticsResponse[] }) => {
  const { t } = useTranslation();
  return (
    <TableContainer>
      <Table fullWidth stackOnMobile>
        <thead>
          <tr>
            <HeaderData>{t('Category')}</HeaderData>
            <HeaderData>{t('Associates in category')}</HeaderData>
            <HeaderData>{t('Free activities')}</HeaderData>
            <HeaderData>{t('Paid activities')}</HeaderData>
            <HeaderData>{t('Users on free activities')}</HeaderData>
            <HeaderData>{t('Users on paid activities')}</HeaderData>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <ZebraRow key={item.categoryName}>
              <TableData>{item.categoryName}</TableData>
              <TableData label={t('Associates in category')}>{item.totalAssociatesPerCategory}</TableData>
              <TableData label={t('Free activities')}>{item.totalFreeActivities}</TableData>
              <TableData label={t('Paid activities')}>{item.totalPaidActivities}</TableData>
              <TableData label={t('Users on free activities')}>{item.usersAttendingFreeActivities}</TableData>
              <TableData label={t('Users on paid activities')}>{item.usersAttendingPaidActivities}</TableData>
            </ZebraRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
};

export default ResponsiveTableComponent;
