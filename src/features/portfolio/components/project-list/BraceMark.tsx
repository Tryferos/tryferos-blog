import { Column } from '@/components/shared/Column';

const braceParts = {
  top: 'M20 2 C14 2 12 5 12 10 L12 24',
  cusp: 'M12 0 C12 8 10 12 4 12 C10 12 12 16 12 24',
  bottom: 'M12 0 L12 14 C12 19 14 22 20 22',
};

export function BraceMark() {
  return (
    <Column aria-hidden className="min-h-0 w-6 flex-1 items-center">
      <BracePart path={braceParts.top} />
      <BraceStem />
      <BracePart path={braceParts.cusp} />
      <BraceStem />
      <BracePart path={braceParts.bottom} />
    </Column>
  );
}

type BracePartProps = { path: string };

function BracePart({ path }: BracePartProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6 shrink-0 text-primary opacity-40"
    >
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

function BraceStem() {
  return <div className="w-0.5 flex-1 bg-primary opacity-40" />;
}
