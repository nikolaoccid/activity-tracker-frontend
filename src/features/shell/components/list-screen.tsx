import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { IconType } from 'react-icons';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { ErrorState } from '../../../shared/ui/error-state.tsx';
import { Pagination } from '../../../shared/ui/pagination.tsx';
import { SearchField } from '../../../shared/ui/search-field.tsx';
import { DashboardHeader } from './dashboard-header.tsx';
import { ContentContainer, DashboardContainer } from './layout.tsx';
import { Navigation } from './navigation.tsx';
import { Divider, HeaderTitle, RowContainer, UsersHeader } from './page-header.tsx';

const Records = styled.span`
  font-family: Axiforma;
  font-size: 15px;
  font-weight: 400;
`;

interface ListScreenProps {
  /** Text in the top bar. */
  headerText: string;
  /** Heading above the toolbar. */
  title: string;
  addLabel: string;
  onAdd: () => void;
  addIcon?: IconType;
  onSearch: (query: string) => void;
  /** True right after the caller reset the query, so the search box empties too. */
  clearSearch?: boolean;
  /** Extra controls rendered before the search box, e.g. a filter select. */
  toolbar?: ReactNode;
  totalItems?: number;
  totalPages?: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  /** The list's query: when it failed, an error with a retry replaces the table. */
  query?: { error: unknown; refetch: () => unknown };
  /** The table or list itself. */
  children: ReactNode;
}

/** Page frame shared by every paginated, searchable list: navigation, header, toolbar, records count, pager. */
export function ListScreen(props: ListScreenProps) {
  const { t } = useTranslation();
  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={props.headerText} />
        <UsersHeader>
          <HeaderTitle>{props.title}</HeaderTitle>
          <RowContainer>
            {props.toolbar}
            <SearchField onSearch={props.onSearch} clearSearch={props.clearSearch} />
            <AddNewButton text={props.addLabel} onClick={props.onAdd} Icon={props.addIcon} />
          </RowContainer>
          <Records>
            {props.totalItems} {t('records found')}
          </Records>
        </UsersHeader>
        <Divider />
        {props.query?.error ? (
          <ErrorState error={props.query.error} onRetry={() => props.query?.refetch()} />
        ) : (
          props.children
        )}
        <Pagination
          totalPages={props.totalPages ?? 0}
          currentPage={props.currentPage}
          setCurrentPage={props.onPageChange}
        />
      </ContentContainer>
    </DashboardContainer>
  );
}
