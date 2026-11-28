import styled from '@emotion/styled';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { colors, radius, space } from './theme.ts';
import { touchMinWidth, touchTarget } from './touch.ts';

const PaginationContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: ${space.sm};
  padding-bottom: 20px;
`;
const PageButton = styled.button<{ active: boolean }>`
  border: 1px solid ${colors.blue100};
  padding: 5px 10px;
  color: ${colors.navy900};
  ${touchMinWidth}
  ${touchTarget}
  border-radius: ${radius.md};
  background-color: ${colors.blue100};

  @media (hover: hover) {
    &:hover {
      background-color: ${colors.navy900};
      color: ${colors.white};
    }
  }
  ${({ active }) =>
    active &&
    `
    background-color: ${colors.navy900};
    color: ${colors.white};
  `}
`;
export function Pagination({
  totalPages,
  currentPage,
  setCurrentPage,
}: {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Mirror the page in the URL without adding a history entry per page.
  useEffect(() => {
    navigate(`${pathname}?page=${currentPage}`, { replace: true });
  }, [currentPage, navigate, pathname]);
  return (
    <PaginationContainer>
      {Array.from({ length: totalPages }, (_, index) => (
        <PageButton active={currentPage === index + 1} key={index + 1} onClick={() => setCurrentPage(index + 1)}>
          {index + 1}
        </PageButton>
      ))}
    </PaginationContainer>
  );
}
