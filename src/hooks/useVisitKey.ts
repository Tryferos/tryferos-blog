import { useLayoutEffect, useState } from 'react';

// Next hides a page on navigation instead of unmounting it, so its state survives.
export function useVisitKey() {
  const [visit, setVisit] = useState(0);

  useLayoutEffect(
    () => () => {
      setVisit(current => current + 1);
    },
    [],
  );

  return visit;
}
