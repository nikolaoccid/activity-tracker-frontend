import { GoDotFill } from 'react-icons/go';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { CategoryColumn } from '../model/category-columns.ts';
import { CategoryColumnCells, CategoryColumnHeaders } from './category-column-cells.tsx';

interface CategoryStatsTableProps {
  data: ProjectAssociatesStatisticsResponse[];
  columns: CategoryColumn[];
  /** Show only the first rows (the overview lists the top categories). */
  limit?: number;
}

/** Statistics per category, one column per figure; categories without associates are left out. */
export function CategoryStatsTable({ data, columns, limit }: CategoryStatsTableProps) {
  const rows = (limit === undefined ? data : data.slice(0, limit)).filter((c) => c.totalAssociatesPerCategory > 0);
  return (
    <TableContainer>
      <Table stackOnMobile stackBelow={488}>
        <thead>
          <tr>
            <th></th>
            <th></th>
            <CategoryColumnHeaders columns={columns} />
          </tr>
        </thead>
        <tbody>
          {rows.map((category) => (
            <TableRow key={category.categoryName}>
              <Icon>
                <GoDotFill size={18} color={colors.navy800} />
              </Icon>
              <TableData>{category.categoryName}</TableData>
              <CategoryColumnCells category={category} columns={columns} centered />
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
