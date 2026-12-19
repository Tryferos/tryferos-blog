import type { CSSProperties } from 'react';
import { Column } from '@/components/shared/Column';
import { CopyButton } from '@/components/shared/CopyButton';
import { copySources } from '@/data/analytics.events';
import { MeetingInvite } from './MeetingInvite';

type Props = { shadow: string; description: string };

export function ShadowExample({ shadow, description }: Props) {
  const shadowStyle: CSSProperties & Record<'--invite-shadow', string> = {
    '--invite-shadow': shadow,
  };
  return (
    <Column gap="md">
      <div className="grid place-items-center rounded-xl bg-muted px-5 py-14 md:px-8 lg:py-20">
        <div
          inert
          className="w-full max-w-80 rounded-xl shadow-(--invite-shadow)"
          style={shadowStyle}
        >
          <MeetingInvite />
        </div>
      </div>
      <p className="max-w-lg text-sm leading-relaxed text-prose">
        <span className="sr-only">Examply design review invitation. </span>
        {description}
      </p>
      <div>
        <CopyButton
          value={`box-shadow: ${shadow};`}
          source={copySources.termCss}
        >
          Copy CSS
        </CopyButton>
      </div>
    </Column>
  );
}
