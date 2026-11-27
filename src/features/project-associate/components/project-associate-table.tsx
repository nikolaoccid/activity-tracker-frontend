import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { GridLoader } from 'react-spinners';

import { ProjectAssociateResponse } from '../../../shared/api';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Icon, RowLink, Table, TableContainer, TableData, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { useSelectedSchoolYear } from '../../school-year';

export function ProjectAssociateTable({ associates }: { associates: ProjectAssociateResponse[] }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: schoolYear, isLoading } = useSelectedSchoolYear();
  const onEditClick = (club: ProjectAssociateResponse) =>
    navigate(`/${schoolYear?.startYear}/project-associates/${club.id}/edit`);
  const onRowClick = (club: ProjectAssociateResponse) =>
    navigate(`/${schoolYear?.startYear}/project-associates/${club.id}`);

  if (isLoading) {
    return <Spinner SpinnerComponent={GridLoader} color={'#2196f3'} />;
  }
  return (
    <TableContainer>
      <Table fullWidth stackOnMobile>
        <tbody>
          {associates.map((club) => (
            <TableRow clickable key={club.id}>
              <Icon onClick={() => onRowClick(club)}>
                <GoDotFill size={18} color={'#00193f'} />
              </Icon>
              <TableDataLeft onClick={() => onRowClick(club)}>
                <RowLink
                  to={`/${schoolYear?.startYear}/project-associates/${club.id}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {club.clubName}
                </RowLink>
              </TableDataLeft>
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
                <IconButton icon={MdEdit} label={t('Edit')} onClick={() => onEditClick(club)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
