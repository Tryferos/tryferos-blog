import { useSyncExternalStore } from 'react';

function subscribe(onChange: () => void) {
  const onChangeAfterRouterSync = () => {
    queueMicrotask(onChange);
  };
  window.navigation.addEventListener(
    'currententrychange',
    onChangeAfterRouterSync,
  );
  return () => {
    window.navigation.removeEventListener(
      'currententrychange',
      onChangeAfterRouterSync,
    );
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
