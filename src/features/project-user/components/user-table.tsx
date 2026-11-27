import styled from '@emotion/styled';
import { GoDotFill } from 'react-icons/go';
import { MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { UserListItem } from '../api/project-user.api.ts';
import { enrollmentStatus, statusColor } from '../model/user-status.ts';

const TableContainer = styled.div`
  height: 100%;
  padding: 0px 25px 0 25px;
  overflow-x: auto;
`;
const TableRow = styled.tr`
  &:hover {
    background-color: #faf9f9;
    border-radius: 10px;
    cursor: pointer;
  }
`;
const TableData = styled.td`
  padding-top: 10px;
`;
const Table = styled.table`
  font-family: Axiforma;
  font-size: 14px;
  color: #696969;
  font-weight: normal;
  width: 100%;
`;
const Icon = styled.td`
  width: 2%;
  padding-top: 10px;
  padding-right: 10px;
  white-space: nowrap;
`;
export function UsersTable({ users }: { users: UserListItem[] }) {
  const { data: schoolYear } = useSelectedSchoolYear();
  const navigate = useNavigate();

  return (
    <TableContainer>
      <Table>
        <tbody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <Icon onClick={() => navigate(`/${schoolYear?.startYear}/users/${user.id}`)}>
                <GoDotFill size={18} color={statusColor(enrollmentStatus(user, schoolYear?.id))} />
              </Icon>
              <TableData onClick={() => navigate(`/${schoolYear?.startYear}/users/${user.id}`)}>
                {user.childName} {user.childSurname}
              </TableData>
              <TableData onClick={() => navigate(`/${schoolYear?.startYear}/users/${user.id}`)}>
                {user.guardianName} {user.guardianSurname}
              </TableData>
              <TableData onClick={() => navigate(`/${schoolYear?.startYear}/users/${user.id}`)}>
                {croatianDateFormat(user.dateOfBirth)}
              </TableData>
              <Icon>
                <MdEdit
                  size={18}
                  color={'#00193f'}
                  onClick={() => navigate(`/${schoolYear?.startYear}/users/${user.id}/edit`)}
                />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
