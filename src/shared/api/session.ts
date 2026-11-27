/**
 * The signed-in session, persisted in localStorage under a versioned schema.
 * Bump SESSION_VERSION when the stored shape changes; older or malformed values are dropped, not guessed at.
 */
const STORAGE_KEY = 'activity-tracker.session';
/** Key used before sessions were versioned: a bare JWT string. Migrated on first read. */
const LEGACY_TOKEN_KEY = 'token';
export const SESSION_VERSION = 1;

export interface Session {
  version: typeof SESSION_VERSION;
  token: string;
}

function isSession(value: unknown): value is Session {
  if (typeof value !== 'object' || value === null) return false;
  const { version, token } = value as Partial<Session>;
  return version === SESSION_VERSION && typeof token === 'string' && token.length > 0;
}

export function readSession(): Session | null {
  const legacy = localStorage.getItem(LEGACY_TOKEN_KEY);
  if (legacy) {
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    if (!localStorage.getItem(STORAGE_KEY)) saveSession(legacy);
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (isSession(parsed)) return parsed;
  } catch {
    // fall through: unreadable value is treated like no session
  }
  localStorage.removeItem(STORAGE_KEY);
  return null;
}

export function saveSession(token: string): void {
  const session: Session = { version: SESSION_VERSION, token };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  signedOutNotified = false;
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LEGACY_TOKEN_KEY);
}

export function getToken(): string | null {
  return readSession()?.token ?? null;
}

type Listener = () => void;
const expiredListeners = new Set<Listener>();
let signedOutNotified = false;

/** Subscribes to "the server rejected our token". Returns the unsubscribe function. */
export function onSessionExpired(listener: Listener): () => void {
  expiredListeners.add(listener);
  return () => expiredListeners.delete(listener);
}

/**
 * Called by the HTTP layer on a 401 for a request that carried a token.
 * Clears the session and notifies listeners once, however many in-flight requests fail together.
 */
export function expireSession(): void {
  if (signedOutNotified) return;
  signedOutNotified = true;
  clearSession();
  expiredListeners.forEach((listener) => listener());
}
