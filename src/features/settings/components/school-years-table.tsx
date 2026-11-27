import styled from '@emotion/styled';
import { GoDotFill } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';

import { SchoolYear } from '../../../shared/api';
import { useDeleteSchoolYear } from '../../school-year';

const TableContainer = styled.div`
  height: 100%;
  padding: 0px 25px 0 25px;
  width: 100%;
  overflow-x: auto;
`;
const TableRow = styled.tr`
  &:hover {
    background-color: #faf9f9;
    border-radius: 10px;
    cursor: default;
  }
`;
const TableDataLeft = styled.td`
  text-align: left;
`;
const Table = styled.table`
  font-family: Axiforma;
  font-size: 14px;
  color: #696969;
  font-weight: normal;
`;
const Icon = styled.td`
  width: 2%;
  padding-top: 10px;
  padding-right: 10px;
  white-space: nowrap;
  cursor: pointer;
`;
export function SchoolYearsTable({ schoolYears }: { schoolYears: SchoolYear[] }) {
  const { mutate: deleteSchoolYear } = useDeleteSchoolYear();

  return (
    <TableContainer>
      <Table>
        <tbody>
          {schoolYears.map((schoolYear) => (
            <TableRow key={schoolYear.id}>
              <Icon>
                <GoDotFill size={18} color={'#00193f'} />
              </Icon>
              <TableDataLeft>
                {schoolYear.startYear} / {schoolYear.endYear}
              </TableDataLeft>
              <Icon>
                <MdDelete size={18} color={'#00193f'} onClick={() => deleteSchoolYear(schoolYear.id)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
