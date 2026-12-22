import { armPoses, armWidth } from '@/data/project-mascot.geometry';
import { armPath } from '@/lib/project-mascot-shapes';

const legs = [
  armPath(armPoses.inner.rest, false),
  armPath(armPoses.inner.rest, true),
].join('');

export function HelperLegs() {
  return (
    <g fill="none" strokeWidth={armWidth} strokeLinecap="round">
      <path d={legs} className="stroke-mascot-skills" />
      <path d={legs} className="stroke-mascot-ink/14" />
    </g>
  );
}
