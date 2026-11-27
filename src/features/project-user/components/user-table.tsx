import { GoDotFill } from 'react-icons/go';
import { MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

import { Icon, Table, TableContainer, TableData, TableRow } from '../../../shared/ui/table.tsx';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { UserListItem } from '../api/project-user.api.ts';
import { enrollmentStatus, statusColor } from '../model/user-status.ts';

export function UsersTable({ users }: { users: UserListItem[] }) {
  const { data: schoolYear } = useSelectedSchoolYear();
  const navigate = useNavigate();

  return (
    <TableContainer>
      <Table fullWidth>
        <tbody>
          {users.map((user) => (
            <TableRow clickable key={user.id}>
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
