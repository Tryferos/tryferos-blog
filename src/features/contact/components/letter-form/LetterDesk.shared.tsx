import type { RefObject } from 'react';

import { Column } from '@/components/shared/Column';
import type { ContactLetter } from '@/data/contact-letter.schema';
import type { LetterCourier } from '../../types/letter-courier.types';
import type { HelperGlance } from '../../types/letter-helper.types';
import { LetterForm } from './LetterForm';

type Props = {
  sceneRef: RefObject<HTMLDivElement>;
  isSending: boolean;
  isShipping: boolean;
  signedOn: Date | undefined;
  glance: HelperGlance;
  courier: LetterCourier;
  draft?: ContactLetter;
};

export function LetterDesk({ sceneRef, ...letter }: Props) {
  return (
    <Column ref={sceneRef} gap="lg" className="mx-auto w-full max-w-xl">
      <Column data-part="heading" gap="sm" className="items-center text-center">
        <h1 className="text-3xl font-semibold">Write me a letter</h1>
        <p className="text-lg text-balance text-muted-foreground">
          For a project, a question or just hello.
        </p>
      </Column>
      <LetterForm {...letter} />
    </Column>
  );
}
