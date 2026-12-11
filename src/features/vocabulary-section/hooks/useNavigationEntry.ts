import { useSyncExternalStore } from 'react';

function subscribe(onChange: () => void) {
  window.navigation.addEventListener('currententrychange', onChange);
  return () => {
    window.navigation.removeEventListener('currententrychange', onChange);
  };
}

function currentEntry() {
  return window.navigation.currentEntry;
}

function serverEntry() {
  return null;
}

export function useNavigationEntry() {
  return useSyncExternalStore(subscribe, currentEntry, serverEntry);
}
