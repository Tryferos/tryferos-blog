import { useSelector } from '@tanstack/react-form';
import type { ChangeEvent } from 'react';

import { firstErrorMessage } from '../lib/first-error-message';
import { useFieldContext } from '../lib/letter-field-context';
import type { LetterFieldElement } from '../types/letter-field.types';

export function useLetterControl() {
  const field = useFieldContext<string>();
  const value = useSelector(field.store, state => state.value);
  const error = useSelector(field.store, state =>
    firstErrorMessage(state.meta.errors),
  );
  const { name } = field;

  return {
    error,
    controlProps: {
      id: name,
      name,
      value,
      required: true,
      'aria-invalid': error !== undefined,
      'aria-describedby': `${name}-error`,
      onBlur: field.handleBlur,
      onChange: (event: ChangeEvent<LetterFieldElement>) => {
        field.handleChange(event.target.value);
      },
    },
  };
}
