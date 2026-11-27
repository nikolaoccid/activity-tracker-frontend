import { GoDotFill } from 'react-icons/go';
import { MdDelete, MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { GridLoader } from 'react-spinners';

import { Category } from '../../../shared/api';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Icon, Table, TableContainer, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { useDeleteCategory } from '../hooks/use-category-mutations.ts';

export function CategoriesTable({ categories }: { categories: Category[] }) {
  const navigate = useNavigate();
  const { data: schoolYear, isLoading } = useSelectedSchoolYear();
  const { mutate: deleteCategory } = useDeleteCategory();

  if (isLoading) {
    return <Spinner SpinnerComponent={GridLoader} color={'#2196f3'} />;
  }
  return (
    <TableContainer>
      <Table>
        <tbody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <Icon pointer>
                <GoDotFill size={18} color={'#00193f'} />
              </Icon>
              <TableDataLeft>{category.categoryName}</TableDataLeft>
              <Icon pointer>
                <MdEdit
                  size={18}
                  color={'#00193f'}
                  onClick={() => navigate(`/${schoolYear?.startYear}/categories/${category.id}/edit`)}
                />
                <MdDelete size={18} color={'#00193f'} onClick={() => deleteCategory(category.id)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
