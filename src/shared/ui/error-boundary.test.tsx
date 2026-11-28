import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ErrorBoundary } from './error-boundary.tsx';

function Broken({ broken }: { broken: boolean }) {
  if (broken) throw new Error('render failed');
  return <p>fine</p>;
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined); // React logs caught render errors
    vi.stubGlobal('reportError', vi.fn());
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('shows an error state and reports the error instead of crashing', () => {
    render(
      <ErrorBoundary>
        <Broken broken />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(reportError).toHaveBeenCalledOnce();
  });

  it('renders the children again once resetKey changes', () => {
    const { rerender } = render(
      <ErrorBoundary resetKey="/a">
        <Broken broken />
      </ErrorBoundary>,
    );
    rerender(
      <ErrorBoundary resetKey="/b">
        <Broken broken={false} />
      </ErrorBoundary>,
    );
    expect(screen.getByText('fine')).toBeInTheDocument();
  });
});
