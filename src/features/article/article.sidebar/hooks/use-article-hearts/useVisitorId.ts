import { useSyncExternalStore } from 'react';

const storageKey = 'tryferos:visitor-id';

let visitorId: string | null = null;

function readVisitorId() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) return stored;
    const created = crypto.randomUUID();
    localStorage.setItem(storageKey, created);
    return created;
  } catch {
    return crypto.randomUUID();
  }
}

function currentVisitorId() {
  visitorId ??= readVisitorId();
  return visitorId;
}

function subscribe() {
  return () => undefined;
}

export function useVisitorId() {
  return useSyncExternalStore(subscribe, currentVisitorId, () => null);
}
