import { Link } from '@/components/shared/Link';
import { Row } from '@/components/shared/Row';
import { Tooltip } from '@/components/ui/Tooltip';
import { linterLinks } from '../../data/linter.links';

export function LinterLinks() {
  return (
    <Row render={<ul />}>
      {linterLinks.map(link => (
        <li key={link.href}>
          <Tooltip>
            <Tooltip.Trigger
              render={
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  variant="subtle"
                  size="icon-sm"
                />
              }
            >
              <link.icon aria-hidden />
            </Tooltip.Trigger>
            <Tooltip.Content>{link.label}</Tooltip.Content>
          </Tooltip>
        </li>
      ))}
    </Row>
  );
}
