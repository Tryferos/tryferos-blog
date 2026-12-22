import { WaxSealArt } from '../envelope-art/WaxSealArt.shared';

export function WaxSeal() {
  return (
    <svg
      aria-hidden
      data-part="seal"
      viewBox="0 0 64 64"
      className="letter-seal size-16"
    >
      <WaxSealArt />
    </svg>
  );
}
