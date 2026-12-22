import type { ComponentProps } from 'react';

import { Input } from '@/components/ui/Input';
import { useLetterControl } from '../../hooks/useLetterControl';
import { LetterField } from './LetterField.shared';

type Props = ComponentProps<typeof Input> & { label: string };

export function LetterInput({ label, ...props }: Props) {
  const { error, controlProps } = useLetterControl();

  return (
    <LetterField id={controlProps.id} label={label} error={error}>
      <Input variant="letter" {...props} {...controlProps} />
    </LetterField>
  );
}
