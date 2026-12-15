import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { SineWave } from './SineWave';

type Props = { id: string; children: string };

export function ProjectListLabel({ id, children }: Props) {
  return (
    <Row
      gap="sm"
      className="items-center md:absolute md:inset-y-0 md:right-full md:mr-2"
    >
      <Eyebrow id={id} className="px-3 md:vertical-text md:px-0">
        {children}
      </Eyebrow>
      <Column className="hidden self-stretch md:flex">
        <SineWave />
      </Column>
    </Row>
  );
}
