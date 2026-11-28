import { useTranslation } from 'react-i18next';

import { ProjectAssociatesStatisticsResponse } from '../../../shared/api';
import { HeaderData, TableData } from '../../../shared/ui/table.tsx';
import { CategoryColumn } from '../model/category-columns.ts';

/** One header cell per column. */
export function CategoryColumnHeaders({ columns }: { columns: CategoryColumn[] }) {
  const { t } = useTranslation();
  return (
    <>
      {columns.map((column) => (
        <HeaderData key={column.label(t)}>{column.label(t)}</HeaderData>
      ))}
    </>
  );
}

/** One data cell per column for a category, labelled so phone cards can print "Label: value". */
export function CategoryColumnCells({
  category,
  columns,
  centered,
}: {
  category: ProjectAssociatesStatisticsResponse;
  columns: CategoryColumn[];
  centered?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <>
      {columns.map((column) => (
        <TableData key={column.label(t)} centered={centered} label={column.label(t)}>
          {column.value(category)}
        </TableData>
      ))}
    </>
  );
}
