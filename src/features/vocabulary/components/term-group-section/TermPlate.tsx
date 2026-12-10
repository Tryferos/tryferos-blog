import { platesSpriteHref } from '../../data/plates.config';

type Props = { plateId: string };

export function TermPlate({ plateId }: Props) {
  return (
    <div className="plate-grain relative aspect-5/3 w-full overflow-hidden rounded-lg bg-plate-paper">
      <svg
        viewBox="0 0 120 72"
        aria-hidden
        className="absolute inset-0 size-full font-sans"
      >
        <use href={`${platesSpriteHref}#${plateId}`} />
      </svg>
    </div>
  );
}
