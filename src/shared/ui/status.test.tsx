import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Status } from './status.tsx';

describe('Status', () => {
  it.each([
    ['active', 'ACTIVE'],
    ['pending', 'PENDING'],
    ['inactive', 'INACTIVE'],
  ] as const)('shows the %s label in upper case', (status, label) => {
    render(<Status status={status} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });
});
