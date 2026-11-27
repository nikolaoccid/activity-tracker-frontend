import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdDelete } from 'react-icons/md';

import { SchoolYearResponse } from '../../../shared/api';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { Icon, Table, TableContainer, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { useDeleteSchoolYear } from '../../school-year';

export function SchoolYearsTable({ schoolYears }: { schoolYears: SchoolYearResponse[] }) {
  const { t } = useTranslation();
  const { mutate: deleteSchoolYear } = useDeleteSchoolYear();

  return (
    <TableContainer>
      <Table stackOnMobile>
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
                <IconButton icon={MdDelete} label={t('Delete')} onClick={() => deleteSchoolYear(schoolYear.id)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
