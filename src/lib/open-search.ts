const openSearchEvent = 'open-search';

export function openSearch() {
  document.dispatchEvent(new Event(openSearchEvent));
}

export function onOpenSearch(listener: () => void) {
  document.addEventListener(openSearchEvent, listener);
  return () => {
    document.removeEventListener(openSearchEvent, listener);
  };
}
