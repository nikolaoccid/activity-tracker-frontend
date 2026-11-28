import { GoDotFill } from 'react-icons/go';

import { SchoolYearResponse } from '../../../shared/api';
import { DeleteButton } from '../../../shared/ui/row-actions.tsx';
import { Icon, Table, TableContainer, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useDeleteSchoolYear } from '../../school-year';

export function SchoolYearsTable({ schoolYears }: { schoolYears: SchoolYearResponse[] }) {
  const { mutate: deleteSchoolYear } = useDeleteSchoolYear();

  return (
    <TableContainer>
      <Table stackOnMobile>
        <tbody>
          {schoolYears.map((schoolYear) => (
            <TableRow key={schoolYear.id}>
              <Icon pointer>
                <GoDotFill size={18} color={colors.navy800} />
              </Icon>
              <TableDataLeft>
                {schoolYear.startYear} / {schoolYear.endYear}
              </TableDataLeft>
              <Icon pointer>
                <DeleteButton onClick={() => deleteSchoolYear(schoolYear.id)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
