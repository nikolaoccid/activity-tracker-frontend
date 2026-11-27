import styled from '@emotion/styled';
import { ComponentProps } from 'react';
import { Link } from 'react-router-dom';

/** Scroll wrapper around a table; `padded` adds the top spacing used under a section header. */
export const TableContainer = styled.div<{ padded?: boolean }>`
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  padding: ${({ padded }) => (padded ? '10px 25px 0 25px' : '0 25px')};
  overflow-x: auto;
  @media (max-width: 600px) {
    padding-left: 16px;
    padding-right: 16px;
  }
`;

export const Table = styled.table<{ fullWidth?: boolean; stackOnMobile?: boolean }>`
  font-family: Axiforma;
  font-size: 14px;
  color: #696969;
  font-weight: normal;
  ${({ fullWidth }) => fullWidth && 'width: 100%;'}
  ${({ stackOnMobile }) =>
    stackOnMobile &&
    `
    @media (max-width: 600px) {
      display: block;
      thead { display: none; }
      tbody { display: block; }
      td[data-label]::before { content: attr(data-label) ': '; color: #8a8a8a; }
      td[data-label]:empty { display: none; }
      tr {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        column-gap: 10px;
        padding: 10px 0;
        border-bottom: 1px solid #ececec;
      }
      td { display: block; padding: 2px 0; text-align: left; overflow-wrap: anywhere; }
      td:first-of-type { grid-column: 1; grid-row: 1; }
      td:nth-of-type(2) { grid-column: 2; grid-row: 1; font-weight: bold; }
      td:last-of-type { grid-column: 3; grid-row: 1; }
      td:nth-of-type(n + 3):not(:last-of-type) { grid-column: 2 / span 2; }
    }
  `}
`;

export const TableRow = styled.tr<{ clickable?: boolean }>`
  &:hover {
    background-color: #faf9f9;
    border-radius: 10px;
    cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};
  }
`;

const Cell = styled.td<{ centered?: boolean }>`
  padding-top: 10px;
  ${({ centered }) => centered && 'text-align: center;'}
`;

type TableDataProps = ComponentProps<typeof Cell> & { label?: string };

/** `label` names the cell on phones, where rows are stacked and the header row is hidden. */
export function TableData({ label, ...props }: TableDataProps) {
  return <Cell data-label={label} {...props} />;
}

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
