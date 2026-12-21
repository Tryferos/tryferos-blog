const quietEntryKeys = new Set<string>();
let pendingReturn: AbortController | undefined;

export function returnQuietlyTo(href: string) {
  pendingReturn?.abort();
  const waiting = new AbortController();
  pendingReturn = waiting;

  const startPath = window.location.pathname;
  const target = new URL(href, window.location.href);
  const onEntryChange = () => {
    const entry = window.navigation.currentEntry;
    if (entry?.url === undefined || entry.url === null) return;
    const url = new URL(entry.url);
    const isStillLeaving = url.pathname === startPath;
    if (isStillLeaving) return;
    waiting.abort();
    const isTarget =
      url.pathname === target.pathname && url.hash === target.hash;
    if (isTarget) quietEntryKeys.add(entry.key);
  };
  window.navigation.addEventListener('currententrychange', onEntryChange, {
    signal: waiting.signal,
  });
}

export function isQuietReturn(entry: NavigationHistoryEntry) {
  return quietEntryKeys.has(entry.key);
}
