import { GoDotFill } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';

import { SchoolYear } from '../../../shared/api';
import { Icon, Table, TableContainer, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { useDeleteSchoolYear } from '../../school-year';

export function SchoolYearsTable({ schoolYears }: { schoolYears: SchoolYear[] }) {
  const { mutate: deleteSchoolYear } = useDeleteSchoolYear();

  return (
    <TableContainer>
      <Table>
        <tbody>
          {schoolYears.map((schoolYear) => (
            <TableRow key={schoolYear.id}>
              <Icon pointer>
                <GoDotFill size={18} color={'#00193f'} />
              </Icon>
              <TableDataLeft>
                {schoolYear.startYear} / {schoolYear.endYear}
              </TableDataLeft>
              <Icon pointer>
                <MdDelete size={18} color={'#00193f'} onClick={() => deleteSchoolYear(schoolYear.id)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
