import { EnvelopeFlap } from './EnvelopeFlap.shared';

export function EnvelopeBack() {
  return (
    <>
      <svg
        aria-hidden
        data-part="panel"
        viewBox="0 0 600 380"
        className="letter-panel"
      >
        <path
          d="M0 4Q0 0 4 0H596Q600 0 600 4V364Q600 380 584 380H16Q0 380 0 364Z"
          className="fill-(--envelope-inside)"
        />
      </svg>
      <EnvelopeFlap
        part="flap-open"
        className="letter-flap-open"
        fillClassName="fill-(--envelope-inside)"
      />
    </>
  );
}
