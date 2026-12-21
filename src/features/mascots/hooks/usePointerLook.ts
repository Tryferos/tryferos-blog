import { useEffect, useRef, useState } from 'react';

import { lookToward } from '../lib/look-toward';

const straightAhead = { x: 0, y: 0 };

export function usePointerLook<Target extends Element>() {
  const target = useRef<Target>(null);
  const [look, setLook] = useState(straightAhead);

  useEffect(() => {
    const follow = (event: PointerEvent) => {
      if (!target.current) return;
      const next = lookToward(target.current.getBoundingClientRect(), {
        x: event.clientX,
        y: event.clientY,
      });
      setLook(current => {
        const isUnchanged = current.x === next.x && current.y === next.y;
        return isUnchanged ? current : next;
      });
    };
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      window.removeEventListener('pointermove', follow);
    };
  }, []);

  return { target, look };
}
