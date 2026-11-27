import { GoDotFill } from 'react-icons/go';
import { MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { GridLoader } from 'react-spinners';

import { ProjectAssociate } from '../../../shared/api';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Icon, Table, TableContainer, TableData, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { useSelectedSchoolYear } from '../../school-year';

export function ProjectAssociateTable({ associates }: { associates: ProjectAssociate[] }) {
  const navigate = useNavigate();
  const { data: schoolYear, isLoading } = useSelectedSchoolYear();
  const onEditClick = (club: ProjectAssociate) =>
    navigate(`/${schoolYear?.startYear}/project-associates/${club.id}/edit`);
  const onRowClick = (club: ProjectAssociate) => navigate(`/${schoolYear?.startYear}/project-associates/${club.id}`);

  if (isLoading) {
    return <Spinner SpinnerComponent={GridLoader} color={'#2196f3'} />;
  }
  return (
    <TableContainer>
      <Table fullWidth>
        <tbody>
          {associates.map((club) => (
            <TableRow clickable key={club.id}>
              <Icon onClick={() => onRowClick(club)}>
                <GoDotFill size={18} color={'#00193f'} />
              </Icon>
              <TableDataLeft onClick={() => onRowClick(club)}>{club.clubName}</TableDataLeft>
              <TableData centered onClick={() => onRowClick(club)}>
                {club.contactPerson}
              </TableData>
              <TableData centered onClick={() => onRowClick(club)}>
                {club.email}
              </TableData>
              <TableData centered onClick={() => onRowClick(club)}>
                {club.mobilePhone}
              </TableData>
              <Icon>
                <MdEdit size={18} color={'#00193f'} onClick={() => onEditClick(club)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
