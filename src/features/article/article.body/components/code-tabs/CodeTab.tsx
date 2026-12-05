import type { ReactNode } from 'react';

type Props = { label: string; icon: ReactNode; children: ReactNode };

export function CodeTab({ children }: Props) {
  return children;
}
