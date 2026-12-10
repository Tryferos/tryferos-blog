import { Column } from '@/components/shared/Column';

type Props = { eyebrow: string; title: string; description: string };

export function PreviewHeading({ eyebrow, title, description }: Props) {
  return (
    <Column gap="xs">
      <span className="text-xs font-semibold tracking-widest text-link uppercase">
        {eyebrow}
      </span>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </Column>
  );
}
