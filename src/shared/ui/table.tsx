import styled from '@emotion/styled';
import { ComponentProps } from 'react';
import { Link } from 'react-router-dom';

import { colors, fontSize, radius, shadow } from './theme.ts';

/** Scroll wrapper around a table; `padded` adds the top spacing used under a section header. */
export const TableContainer = styled.div<{ padded?: boolean }>`
  box-sizing: border-box;
  flex: 0 0 auto;
  width: 100%;
  margin: ${({ padded }) => (padded ? '12px 0 0' : '0')};
  background-color: ${colors.white};
  border: 1px solid ${colors.borderSoft};
  border-radius: ${radius.lg};
  box-shadow: ${shadow.sm};
  overflow-x: auto;
  container-type: inline-size;
`;

/** Width of the table's own container (sheet or page column) below which rows stack into cards. */
const DEFAULT_STACK_BELOW = 540;

/**
 * `stackOnMobile`: when its container is narrower than `stackBelow` px (default 540, tables with few narrow columns can pass less) each row becomes a card of labelled values (give data cells a `label`).
 * `scrollOnMobile`: opt-out with a reason, for a table that must stay a grid; keep it scrollable and focusable.
 * One of the two is required, see `table-guard.test.ts`.
 */
export const Table = styled.table<{
  fullWidth?: boolean;
  stackOnMobile?: boolean;
  scrollOnMobile?: string;
  stackBelow?: number;
  /** Wide tables that scroll sideways keep their first column (the row's name) in view. */
  stickyFirstColumn?: boolean;
}>`
  font-family: Axiforma;
  font-size: ${fontSize.sm};
  color: ${colors.textBody};
  font-weight: normal;
  border-collapse: collapse;
  ${({ fullWidth }) => fullWidth && 'width: 100%;'}
  ${({ stickyFirstColumn }) =>
    stickyFirstColumn &&
    `
    thead tr { background-color: ${colors.surfaceAlt}; }
    th:first-of-type, td:first-of-type {
      position: sticky;
      left: 0;
      z-index: 1;
      min-width: 130px;
      background-color: inherit;
      box-shadow: 1px 0 0 ${colors.border};
    }
  `}
  ${({ stackOnMobile, stackBelow = DEFAULT_STACK_BELOW }) =>
    stackOnMobile &&
    `
    @container (max-width: ${stackBelow}px) {
      display: block;
      thead { display: none; }
      tbody { display: block; }
      td[data-label]::before { content: attr(data-label) ': '; color: ${colors.textFaint}; }
      td[data-label]:empty { display: none; }
      tr {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        column-gap: 12px;
        align-items: center;
        padding: 14px 16px;
        border-bottom: 1px solid ${colors.borderLight};
      }
      td { display: block; grid-column: 2; padding: 2px 0; text-align: left; overflow-wrap: anywhere; }
      td[data-icon]:first-of-type { grid-column: 1; grid-row: 1; align-self: center; }
      td[data-icon]:first-of-type + td, td:first-of-type:not([data-icon]) { grid-column: 2; grid-row: 1; font-weight: bold; }
      td[data-icon]:last-of-type:not(:first-of-type) { grid-column: 3; grid-row: 1 / span 6; align-self: center; }
    }
  `}
`;

export const TableRow = styled.tr<{ clickable?: boolean }>`
  background-color: ${colors.white};
  border-bottom: 1px solid ${colors.border};
  transition: background-color 0.12s;
  &:last-of-type {
    border-bottom: 0;
  }
  &:hover {
    background-color: ${colors.blue50};
    cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};
  }
`;

const Cell = styled.td<{ centered?: boolean }>`
  padding: 14px 16px;
  ${({ centered }) => centered && 'text-align: center;'}
`;

type TableDataProps = ComponentProps<typeof Cell> & { label?: string };

/** `label` names the cell on phones, where rows are stacked and the header row is hidden. */
export function TableData({ label, ...props }: TableDataProps) {
  return <Cell data-label={label} {...props} />;
}

export const TableDataLeft = styled.td`
  padding: 14px 16px;
  text-align: left;
`;

const IconCell = styled.td<{ pointer?: boolean }>`
  width: 2%;
  padding: 14px 12px 14px 16px;
  white-space: nowrap;
  ${({ pointer }) => pointer && 'cursor: pointer;'}
`;

/** Narrow leading or trailing cell that holds an icon; marked so stacked phone rows can place it. */
export function Icon(props: ComponentProps<typeof IconCell>) {
  return <IconCell data-icon {...props} />;
}

export const HeaderData = styled.th`
  padding: 12px 16px;
  text-align: left;
  font-family: Inter, system-ui, sans-serif;
  font-size: ${fontSize.xs};
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${colors.textSlate};
  background-color: ${colors.surfaceAlt};
  border-bottom: 1px solid ${colors.border};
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
