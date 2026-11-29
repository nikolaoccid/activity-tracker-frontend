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
  margin-top: auto;
  padding: 24px 0;
`;
const PageButton = styled.button<{ active: boolean }>`
  border: 1px solid ${colors.borderSoft};
  padding: 5px 10px;
  font-weight: 500;
  color: ${colors.navy900};
  box-shadow: none;
  ${touchMinWidth}
  ${touchTarget}
  border-radius: ${radius.md};
  background-color: ${colors.white};
  @media (hover: hover) {
    &:hover:not(:disabled) {
      background-color: ${colors.blue50};
      color: ${colors.blue700};
      box-shadow: none;
    }
  }
  ${({ active }) =>
    active &&
    `
    background: linear-gradient(135deg, ${colors.blue600}, ${colors.blue700});
    border-color: transparent;
    color: ${colors.white};
    &:hover:not(:disabled) {
      background: linear-gradient(135deg, ${colors.blue600}, ${colors.blue700});
      color: ${colors.white};
    }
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
