import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';

const steps = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];

export function OrderTracker() {
  return (
    <div data-part="reveal" className="relative">
      <span className="absolute inset-y-1 left-0.75 w-px bg-foreground/15" />
      <Column gap="sm" render={<ol />}>
        {steps.map((label, index) => {
          const isCurrent = index === 0;
          return (
            <li
              key={label}
              data-current={isCurrent || undefined}
              className="group/step text-muted-foreground data-current:font-semibold data-current:text-foreground"
            >
              <Row gap="sm" className="items-center">
                <span className="relative size-2 rounded-full bg-muted ring-1 ring-foreground/15 group-data-current/step:bg-reward-success group-data-current/step:ring-0">
                  {isCurrent && (
                    <span
                      data-part="pulse"
                      className="absolute inset-0 rounded-full bg-reward-success opacity-0"
                    />
                  )}
                </span>
                {label}
              </Row>
            </li>
          );
        })}
      </Column>
    </div>
  );
}
