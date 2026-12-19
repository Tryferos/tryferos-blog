const quietEntryKeys = new Set<string>();

export function returnQuietlyTo(href: string) {
  const target = new URL(href, window.location.href);
  const onEntryChange = () => {
    const entry = window.navigation.currentEntry;
    if (entry?.url === undefined || entry.url === null) return;
    const url = new URL(entry.url);
    const isTargetPage = url.pathname === target.pathname;
    if (!isTargetPage) return;
    window.navigation.removeEventListener('currententrychange', onEntryChange);
    const isTargetTerm = url.hash === target.hash;
    if (isTargetTerm) quietEntryKeys.add(entry.key);
  };
  window.navigation.addEventListener('currententrychange', onEntryChange);
}

export function isQuietReturn(entry: NavigationHistoryEntry) {
  return quietEntryKeys.has(entry.key);
}
