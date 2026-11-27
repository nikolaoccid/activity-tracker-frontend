import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

/** Scroll wrapper around a table; `padded` adds the top spacing used under a section header. */
export const TableContainer = styled.div<{ padded?: boolean }>`
  height: 100%;
  padding: ${({ padded }) => (padded ? '10px 25px 0 25px' : '0 25px')};
  overflow-x: auto;
`;

export const Table = styled.table<{ fullWidth?: boolean }>`
  font-family: Axiforma;
  font-size: 14px;
  color: #696969;
  font-weight: normal;
  ${({ fullWidth }) => fullWidth && 'width: 100%;'}
`;

export const TableRow = styled.tr<{ clickable?: boolean }>`
  &:hover {
    background-color: #faf9f9;
    border-radius: 10px;
    cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};
  }
`;

export const TableData = styled.td<{ centered?: boolean }>`
  padding-top: 10px;
  ${({ centered }) => centered && 'text-align: center;'}
`;

export const TableDataLeft = styled.td`
  text-align: left;
`;

/** Narrow leading or trailing cell that holds an icon. */
export const Icon = styled.td<{ pointer?: boolean }>`
  width: 2%;
  padding-top: 10px;
  padding-right: 10px;
  white-space: nowrap;
  ${({ pointer }) => pointer && 'cursor: pointer;'}
`;

export const HeaderData = styled.th`
  font-weight: bold;
  text-wrap: normal;
  word-wrap: break-word;
`;

/** Link inside a row's main cell: keyboard users reach the row's detail page through it. */
export const RowLink = styled(Link)`
  color: inherit;
  text-decoration: none;
  font-weight: inherit;
  &:hover {
    color: inherit;
    text-decoration: underline;
  }
`;
