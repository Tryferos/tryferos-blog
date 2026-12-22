import { revalidateLogic } from '@tanstack/react-form';
import { useRef } from 'react';
import { toast } from 'sonner';

import {
  type ContactLetter,
  contactLetterSchema,
} from '@/data/contact-letter.schema';
import { sendLetter } from '../../actions/send-letter';
import type { LetterCourier } from '../../types/letter-courier.types';
import { useLetterFields } from './useLetterFields';

const blankLetter = { message: '', name: '', email: '' };
const invalidFieldSelector = '[aria-invalid="true"]';

export function useLetterForm(
  { onSign, onReturned, onDelivered }: LetterCourier,
  draft: ContactLetter = blankLetter,
) {
  const formRef = useRef<HTMLFormElement>(null);

  const form = useLetterFields({
    defaultValues: draft,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: contactLetterSchema },
    onSubmitInvalid: () => {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>(invalidFieldSelector)
          ?.focus();
      });
    },
    onSubmit: async ({ value }) => {
      const signing = onSign();
      try {
        await sendLetter(value);
        await signing;
      } catch {
        await signing;
        void onReturned();
        toast.error('The letter didn’t go out. Try again in a moment.');
        return;
      }
      await onDelivered();
    },
  });

  return { form, formRef };
}
