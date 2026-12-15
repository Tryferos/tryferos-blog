import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { IntegralMark } from './IntegralMark';

type Props = { id: string; children: string };

export function ProjectListLabel({ id, children }: Props) {
  return (
    <Row
      gap="md"
      className="items-center lg:absolute lg:inset-y-0 lg:right-full lg:mr-2"
    >
      <Eyebrow id={id} className="px-3 whitespace-nowrap lg:px-0">
        {children}
      </Eyebrow>
      <Column className="hidden self-stretch lg:flex">
        <IntegralMark />
      </Column>
    </Row>
  );
}
