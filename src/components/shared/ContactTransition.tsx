import { type ReactNode, ViewTransition } from 'react';

import {
  contactTransitionName,
  openLetterTransition,
} from '@/data/contact.config';

const sharedMorph = { [openLetterTransition]: 'letter', default: 'none' };

type Props = { children: ReactNode };

export function ContactTransition({ children }: Props) {
  return (
    <ViewTransition
      name={contactTransitionName}
      share={sharedMorph}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
