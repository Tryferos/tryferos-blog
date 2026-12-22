import { PocketArt } from '../envelope-art/PocketArt.shared';
import { EnvelopeFlap } from './EnvelopeFlap.shared';

export function EnvelopeFront() {
  return (
    <>
      <svg
        aria-hidden
        viewBox="0 0 600 380"
        strokeWidth={1.5}
        className="letter-panel letter-pocket stroke-(--envelope-edge)"
      >
        <PocketArt />
      </svg>
      <EnvelopeFlap
        part="flap-closed"
        className="letter-flap-closed"
        fillClassName="fill-(--envelope-fold)"
      />
    </>
  );
}
