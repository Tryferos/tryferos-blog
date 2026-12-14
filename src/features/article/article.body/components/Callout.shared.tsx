import type { Icon } from '@tabler/icons-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { type ReactNode, useId } from 'react';

import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';

const calloutVariants = cva('my-8 rounded-r-xl border-l-3 px-5 py-4', {
  variants: {
    tone: {
      primary: 'border-primary bg-accent/40',
      muted: 'border-muted-foreground/40 bg-muted/60',
    },
  },
  defaultVariants: { tone: 'primary' },
});

const labelIconVariants = cva('size-4.5', {
  variants: {
    tone: { primary: 'text-primary', muted: 'text-muted-foreground' },
  },
  defaultVariants: { tone: 'primary' },
});

type Props = VariantProps<typeof calloutVariants> & {
  icon: Icon;
  label: string;
  children: ReactNode;
};

export function Callout({ icon: LabelIcon, label, tone, children }: Props) {
  const labelId = useId();

  return (
    <section aria-labelledby={labelId} className={calloutVariants({ tone })}>
      <h2
        id={labelId}
        className="font-sans text-base font-semibold text-foreground"
      >
        <Row render={<span />} gap="sm" className="items-center">
          <LabelIcon aria-hidden className={labelIconVariants({ tone })} />
          {label}
        </Row>
      </h2>
      <Spacer size="xs" />
      <div className="text-base/relaxed *:my-0">
        <Column gap="sm">{children}</Column>
      </div>
    </section>
  );
}
