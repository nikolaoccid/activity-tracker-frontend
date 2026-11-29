import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { reloadOnStaleRelease } from './stale-release.ts';

describe('reloadOnStaleRelease', () => {
  const reload = vi.fn();

  beforeEach(() => {
    window.sessionStorage.clear();
    reload.mockClear();
    vi.stubGlobal('location', { ...window.location, reload });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('reloads the page once when a screen fails to load', async () => {
    const pending = reloadOnStaleRelease(new Error('chunk 404'));
    await Promise.race([pending, Promise.resolve()]);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('throws the error when it fails again right after a reload', async () => {
    void reloadOnStaleRelease(new Error('first'));
    await expect(reloadOnStaleRelease(new Error('second'))).rejects.toThrow('second');
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
