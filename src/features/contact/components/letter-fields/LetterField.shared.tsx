import type { ReactNode } from 'react';

import { Field } from '@/components/ui/Field';

type Props = {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
};

export function LetterField({ id, label, error, children }: Props) {
  const isInvalid = error !== undefined;

  return (
    <Field data-invalid={isInvalid}>
      <Field.Label htmlFor={id}>{label}</Field.Label>
      {children}
      <Field.Error id={`${id}-error`}>{error}</Field.Error>
    </Field>
  );
}
