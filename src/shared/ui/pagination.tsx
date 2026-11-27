import styled from '@emotion/styled';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { touchMinWidth, touchTarget } from './touch.ts';

const PaginationContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding-bottom: 20px;
`;
const PageButton = styled.button<{ active: boolean }>`
  border: 1px solid #e0e9ff;
  padding: 5px 10px;
  color: #041643;
  ${touchMinWidth}
  ${touchTarget}
  border-radius: 5px;
  background-color: #e0e9ff;

  @media (hover: hover) {
    &:hover {
      background-color: #041643;
      color: #fff;
    }
  }
  ${({ active }) =>
    active &&
    `
    background-color: #041643;
    color: #ffffff;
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
