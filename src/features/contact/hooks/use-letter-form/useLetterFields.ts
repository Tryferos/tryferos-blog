import { createFormHook } from '@tanstack/react-form';

import { LetterInput } from '../../components/letter-fields/LetterInput';
import { LetterMessage } from '../../components/letter-fields/LetterMessage';
import { fieldContext, formContext } from '../../lib/letter-field-context';

export const { useAppForm: useLetterFields } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { LetterInput, LetterMessage },
  formComponents: {},
});
