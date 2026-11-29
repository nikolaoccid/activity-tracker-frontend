import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { HeaderData, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { CategoryColumn } from '../model/category-columns.ts';
import { CategoryColumnCells, CategoryColumnHeaders } from './category-column-cells.tsx';

interface CategoryStatsTableProps {
  data: ProjectAssociatesStatisticsResponse[];
  columns: CategoryColumn[];
  /** Show only the first rows (the overview lists the top categories). */
  limit?: number;
}

/** Statistics per category, one column per figure; the category name stays in view while the figures scroll sideways. */
export function CategoryStatsTable({ data, columns, limit }: CategoryStatsTableProps) {
  const { t } = useTranslation();
  const rows = (limit === undefined ? data : data.slice(0, limit)).filter((c) => c.totalAssociatesPerCategory > 0);
  return (
    <TableContainer>
      <Table stackOnMobile stackBelow={488} stickyFirstColumn>
        <thead>
          <tr>
            <HeaderData>{t('Category')}</HeaderData>
            <CategoryColumnHeaders columns={columns} />
          </tr>
        </thead>
        <tbody>
          {rows.map((category) => (
            <TableRow key={category.categoryName}>
              <TableData>
                <GoDotFill size={14} color={colors.navy800} style={{ marginRight: 8, verticalAlign: 'middle' }} />
                {category.categoryName}
              </TableData>
              <CategoryColumnCells category={category} columns={columns} centered />
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
