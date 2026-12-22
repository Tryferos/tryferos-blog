import { Textarea } from '@/components/ui/Textarea';
import { useLetterControl } from '../../hooks/useLetterControl';
import { LetterField } from './LetterField.shared';

type Props = { label: string };

export function LetterMessage({ label }: Props) {
  const { error, controlProps } = useLetterControl();

  return (
    <LetterField id={controlProps.id} label={label} error={error}>
      <Textarea variant="letter" {...controlProps} />
    </LetterField>
  );
}
