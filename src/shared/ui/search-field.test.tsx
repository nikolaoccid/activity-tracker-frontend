import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SearchField } from './search-field.tsx';
import { SEARCH_DEBOUNCE_MS } from './use-debounced-search.ts';

describe('SearchField', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  const setup = () => {
    const onSearch = vi.fn();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const view = render(<SearchField onSearch={onSearch} />);
    return { onSearch, user, ...view };
  };

  it('does not search on every keystroke: one call after typing stops', async () => {
    const { onSearch, user } = setup();
    await user.type(screen.getByRole('searchbox'), 'judo');
    expect(onSearch).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS));
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('judo');
  });

  it('restarts the wait with each keystroke, so only the final text is searched', async () => {
    const { onSearch, user } = setup();
    await user.type(screen.getByRole('searchbox'), 'ju');
    act(() => vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 50));
    await user.type(screen.getByRole('searchbox'), 'do');
    act(() => vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS));
    expect(onSearch.mock.calls).toEqual([['judo']]);
  });

  it('clears the search at once when the text is deleted', async () => {
    const { onSearch, user } = setup();
    await user.type(screen.getByRole('searchbox'), 'a');
    act(() => vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS));
    await user.clear(screen.getByRole('searchbox'));
    expect(onSearch).toHaveBeenLastCalledWith('');
  });

  it('has a labelled clear button that empties the field, clears the search and refocuses', async () => {
    const { onSearch, user } = setup();
    expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull();
    await user.type(screen.getByRole('searchbox'), 'abc');
    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(screen.getByRole('searchbox')).toHaveFocus();
    expect(onSearch).toHaveBeenLastCalledWith('');
    act(() => vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS * 2));
    expect(onSearch.mock.calls.filter(([q]) => q === 'abc')).toHaveLength(0);
  });

  it('drops a pending search when it unmounts', async () => {
    const { onSearch, user, unmount } = setup();
    await user.type(screen.getByRole('searchbox'), 'abc');
    unmount();
    act(() => vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS * 2));
    expect(onSearch).not.toHaveBeenCalled();
  });
});
