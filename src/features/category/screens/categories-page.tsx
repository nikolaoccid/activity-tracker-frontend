import styled from '@emotion/styled';
import { useState } from 'react';
import { useAsync } from 'react-async-hook';
import { useTranslation } from 'react-i18next';
import { BiSolidCategoryAlt } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { Pagination } from '../../../shared/ui/pagination.tsx';
import { useSelectedSchoolYear } from '../../school-year';
import { DashboardHeader } from '../../shell';
import { GlobalSearch } from '../../shell';
import { ContentContainer, DashboardContainer } from '../../shell';
import { Navigation } from '../../shell';
import { Divider, HeaderTitle, UsersHeader } from '../../shell';
import { CategoriesTable } from '../components/categories-table.tsx';
import { useGetCategories } from '../hooks/use-get-categories.ts';
export const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  @media (max-width: 1100px) {
    flex-direction: column;
    gap: 20px;
  }
`;
const Records = styled.span`
  font-family: Axiforma;
  font-size: 15px;
  font-weight: 400;
`;
export function CategoriesPage() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const { data: categories, refetch } = useGetCategories(currentPage, searchQuery);

  useAsync(async () => {
    await refetch();
  }, [searchQuery, currentPage]);

  const { data: schoolYear } = useSelectedSchoolYear();
  const navigate = useNavigate();

  const onSearch = (query: string) => {
    setCurrentPage(1);
    setSearchQuery(query);
  };

  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={t('Manage categories')} />
        <UsersHeader>
          <HeaderTitle>{t('Categories list')}</HeaderTitle>
          <RowContainer>
            <GlobalSearch setSearchQuery={onSearch} />
            <AddNewButton
              text={t('Add category')}
              onClick={() => navigate(`/${schoolYear?.startYear}/categories/new`)}
              Icon={BiSolidCategoryAlt}
            />
          </RowContainer>

          <Records>
            {(categories as any)?.meta?.totalItems} {t('records found')}
          </Records>
        </UsersHeader>
        <Divider />
        <CategoriesTable data={categories as any} />
        <Pagination
          totalPages={(categories as any)?.meta?.totalPages}
          currentPage={(categories as any)?.meta?.currentPage}
          setCurrentPage={setCurrentPage}
        />
      </ContentContainer>
    </DashboardContainer>
  );
}
