import styled from '@emotion/styled';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { IconType } from 'react-icons';
import { useNavigate } from 'react-router-dom';

import { AddNewButton } from '../../../shared/ui/add-new-button.tsx';
import { ErrorState } from '../../../shared/ui/error-state.tsx';
import { Pagination } from '../../../shared/ui/pagination.tsx';
import { SearchField } from '../../../shared/ui/search-field.tsx';
import { colors, media } from '../../../shared/ui/theme.ts';
import { useSelectedSchoolYear } from '../../school-year';
import { useListScreen } from '../hooks/use-list-screen.ts';
import { DashboardHeader } from './dashboard-header.tsx';
import { ContentContainer, DashboardContainer } from './layout.tsx';
import { Navigation } from './navigation.tsx';
import { Divider, HeaderTitle, RowContainer, UsersHeader } from './page-header.tsx';

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  ${media.wide} {
    flex-direction: column;
    gap: 12px;
    && > * {
      box-sizing: border-box;
      width: 100%;
      max-width: none;
      min-height: 48px;
    }
  }
`;

const ListBody = styled.div`
  padding: 0 28px;
  ${media.phone} {
    padding: 0 16px;
  }
`;

const Records = styled.span`
  font-family: Axiforma;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.textSlate};
`;

type ListState = ReturnType<typeof useListScreen>['list'];

interface ListScreenProps {
  /** Text in the top bar. */
  headerText: string;
  /** Heading above the toolbar. */
  title: string;
  addLabel: string;
  /** Where "Add" goes, relative to the selected school year, e.g. `users/new`. */
  addTo: string;
  addIcon?: IconType;
  /** What `useListScreen` returns as `list`: search, paging and the query behind the table. */
  list: ListState;
  /** True right after the caller reset the query, so the search box empties too. */
  clearSearch?: boolean;
  /** Extra controls rendered before the search box, e.g. a filter select. */
  toolbar?: ReactNode;
  /** Secondary buttons next to the add button, e.g. a bulk action. */
  extraActions?: ReactNode;
  /** The table or list itself. */
  children: ReactNode;
}

/** Page frame shared by every paginated, searchable list: navigation, header, toolbar, records count, pager. */
export function ListScreen(props: ListScreenProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: schoolYear } = useSelectedSchoolYear();
  return (
    <DashboardContainer>
      <Navigation />
      <ContentContainer>
        <DashboardHeader text={props.headerText} />
        <UsersHeader>
          <HeaderTitle>{props.title}</HeaderTitle>
          <RowContainer>
            {props.toolbar}
            <SearchField onSearch={props.list.onSearch} clearSearch={props.clearSearch} />
            <Actions>
              {props.extraActions}
              <AddNewButton
                text={props.addLabel}
                onClick={() => navigate(`/${schoolYear?.startYear}/${props.addTo}`)}
                Icon={props.addIcon}
              />
            </Actions>
          </RowContainer>
          <Records>
            {props.list.totalItems} {t('records found')}
          </Records>
        </UsersHeader>
        <Divider />
        {props.list.query.error ? (
          <ErrorState error={props.list.query.error} onRetry={() => props.list.query.refetch()} />
        ) : (
          <ListBody>{props.children}</ListBody>
        )}
        <Pagination
          totalPages={props.list.totalPages ?? 0}
          currentPage={props.list.currentPage}
          setCurrentPage={props.list.onPageChange}
        />
      </ContentContainer>
    </DashboardContainer>
  );
}
