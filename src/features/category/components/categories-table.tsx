import { useTranslation } from 'react-i18next';
import { GoDotFill } from 'react-icons/go';
import { MdDelete, MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { GridLoader } from 'react-spinners';

import { CategoryResponse } from '../../../shared/api';
import { IconButton } from '../../../shared/ui/icon-button.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Icon, Table, TableContainer, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { useDeleteCategory } from '../hooks/use-category-mutations.ts';

export function CategoriesTable({ categories }: { categories: CategoryResponse[] }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: schoolYear, isLoading } = useSelectedSchoolYear();
  const { mutate: deleteCategory } = useDeleteCategory();

  if (isLoading) {
    return <Spinner SpinnerComponent={GridLoader} color={'#2196f3'} />;
  }
  return (
    <TableContainer>
      <Table stackOnMobile>
        <tbody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <Icon pointer>
                <GoDotFill size={18} color={'#00193f'} />
              </Icon>
              <TableDataLeft>{category.categoryName}</TableDataLeft>
              <Icon pointer>
                <IconButton
                  icon={MdEdit}
                  label={t('Edit')}
                  onClick={() => navigate(`/${schoolYear?.startYear}/categories/${category.id}/edit`)}
                />
                <IconButton icon={MdDelete} label={t('Delete')} onClick={() => deleteCategory(category.id)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
