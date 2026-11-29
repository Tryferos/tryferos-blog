import { useEffect, useRef } from 'react';

export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delayMilliseconds: number,
) {
  const latestCallback = useRef(callback);
  const timer = useRef<number>(undefined);
  const pendingArgs = useRef<Args>(undefined);

  useEffect(() => {
    latestCallback.current = callback;
  });

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  function flush() {
    window.clearTimeout(timer.current);
    const args = pendingArgs.current;
    if (!args) return;
    pendingArgs.current = undefined;
    latestCallback.current(...args);
  }

  function run(...args: Args) {
    pendingArgs.current = args;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(flush, delayMilliseconds);
  }

  return { run, flush };
}
