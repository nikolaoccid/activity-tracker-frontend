import styled from '@emotion/styled';
import { GoDotFill } from 'react-icons/go';
import { MdDelete, MdEdit } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { GridLoader } from 'react-spinners';

import { Category } from '../../../shared/api';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { useDeleteCategory } from '../hooks/use-category-mutations.ts';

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
              <Icon>
                <GoDotFill size={18} color={'#00193f'} />
              </Icon>
              <TableDataLeft>{category.categoryName}</TableDataLeft>
              <Icon>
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
