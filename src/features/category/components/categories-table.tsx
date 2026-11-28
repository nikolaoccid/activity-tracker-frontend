import { GoDotFill } from 'react-icons/go';
import { useNavigate } from 'react-router-dom';
import { GridLoader } from 'react-spinners';

import { CategoryResponse } from '../../../shared/api';
import { DeleteButton, EditButton } from '../../../shared/ui/row-actions.tsx';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { Icon, Table, TableContainer, TableDataLeft, TableRow } from '../../../shared/ui/table.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { useDeleteCategory } from '../hooks/use-category-mutations.ts';

export function CategoriesTable({ categories }: { categories: CategoryResponse[] }) {
  const navigate = useNavigate();
  const { data: schoolYear, isLoading } = useSelectedSchoolYear();
  const { mutate: deleteCategory } = useDeleteCategory();

  if (isLoading) {
    return <Spinner SpinnerComponent={GridLoader} color={colors.blue500} />;
  }
  return (
    <TableContainer>
      <Table stackOnMobile>
        <tbody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <Icon pointer>
                <GoDotFill size={18} color={colors.navy800} />
              </Icon>
              <TableDataLeft>{category.categoryName}</TableDataLeft>
              <Icon pointer>
                <EditButton onClick={() => navigate(`/${schoolYear?.startYear}/categories/${category.id}/edit`)} />
                <DeleteButton onClick={() => deleteCategory(category.id)} />
              </Icon>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}
