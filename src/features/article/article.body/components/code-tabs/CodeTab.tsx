import type { ReactNode } from 'react';

type Props = { label: string; logo: string; children: ReactNode };

export function CodeTab({ children }: Props) {
  return children;
}
