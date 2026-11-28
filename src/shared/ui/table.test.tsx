import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { HeaderData, Icon, Table, TableData, TableRow } from './table.tsx';

function Sample() {
  return (
    <Table stackOnMobile>
      <thead>
        <tr>
          <HeaderData>Name</HeaderData>
          <HeaderData>Price</HeaderData>
        </tr>
      </thead>
      <tbody>
        <TableRow>
          <Icon>.</Icon>
          <TableData>Judo</TableData>
          <TableData label="Price">20EUR</TableData>
        </TableRow>
      </tbody>
    </Table>
  );
}

describe('stacked table cells', () => {
  it('carry their column name so a phone card can print "Price: 20EUR"', () => {
    render(<Sample />);
    expect(screen.getByText('20EUR')).toHaveAttribute('data-label', 'Price');
  });

  it('keep the header row for screen readers and wide screens', () => {
    render(<Sample />);
    expect(screen.getByRole('columnheader', { name: 'Price' })).toBeInTheDocument();
  });

  it('mark icon cells so the stacked layout can place them in the card corners', () => {
    render(<Sample />);
    expect(screen.getByText('.')).toHaveAttribute('data-icon', 'true');
  });

  it('leave the primary cell unlabelled: it is the card title', () => {
    render(<Sample />);
    expect(screen.getByText('Judo')).not.toHaveAttribute('data-label');
  });
});
