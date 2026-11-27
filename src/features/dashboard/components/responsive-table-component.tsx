import styled from '@emotion/styled';
import { useTranslation } from 'react-i18next';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { HeaderData, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { legacyColumns } from '../model/category-columns.ts';
import { CategoryColumnCells, CategoryColumnHeaders } from './category-column-cells.tsx';

const ZebraRow = styled(TableRow)`
  color: #252424;
  @media (min-width: 901px) {
    &:nth-of-type(even) {
      background-color: #f39e21;
    }
  }
`;

/** Per-category counts on the legacy statistics page. */
export const ResponsiveTableComponent = ({ data }: { data: ProjectAssociatesStatisticsResponse[] }) => {
  const { t } = useTranslation();
  return (
    <TableContainer>
      <Table fullWidth stackOnMobile>
        <thead>
          <tr>
            <HeaderData>{t('Category')}</HeaderData>
            <CategoryColumnHeaders columns={legacyColumns} />
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <ZebraRow key={item.categoryName}>
              <TableData>{item.categoryName}</TableData>
              <CategoryColumnCells category={item} columns={legacyColumns} />
            </ZebraRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
};
