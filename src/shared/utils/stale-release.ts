const KEY = 'stale-release-reload-at';
const COOLDOWN_MS = 30_000;

/**
 * A screen's files are fetched on first use. After a deploy, a tab that was opened before it still points at files
 * the new release no longer has, so the fetch fails. Reloading once picks up the new release; a second failure within
 * the cooldown is a real problem and is thrown to the error boundary instead of looping.
 */
export function reloadOnStaleRelease(error: unknown): Promise<never> {
  const last = Number(window.sessionStorage.getItem(KEY) ?? 0);
  if (Date.now() - last < COOLDOWN_MS) return Promise.reject(error);
  window.sessionStorage.setItem(KEY, String(Date.now()));
  window.location.reload();
  return new Promise<never>(() => undefined);
}
