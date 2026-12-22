import { armWidth } from '@/data/project-mascot.geometry';

type Props = { part: string };

export function HelperArm({ part }: Props) {
  return (
    <g fill="none" strokeWidth={armWidth} strokeLinecap="round">
      <path data-part={part} className="stroke-mascot-skills" />
      <path data-part={part} className="stroke-mascot-ink/14" />
    </g>
  );
}
