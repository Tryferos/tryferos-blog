import { Column } from '@/components/shared/Column';

const braceParts = {
  top: 'M28 3 C20 3 16 7 16 14 L16 32',
  cusp: 'M16 0 C16 10 13 16 5 16 C13 16 16 22 16 32',
  bottom: 'M16 0 L16 18 C16 25 20 29 28 29',
};

export function BraceMark() {
  return (
    <Column aria-hidden className="min-h-0 w-8 flex-1 items-center">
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
      viewBox="0 0 32 32"
      className="size-8 shrink-0 text-primary opacity-40"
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
