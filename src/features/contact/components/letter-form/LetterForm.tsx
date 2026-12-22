import { Column } from '@/components/shared/Column';
import { ContactTransition } from '@/components/shared/ContactTransition';
import { Grid } from '@/components/shared/Grid';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import type { ContactLetter } from '@/data/contact-letter.schema';
import { ownerFirstName } from '@/data/site.config';
import { useLetterForm } from '../../hooks/use-letter-form/useLetterForm';
import type { LetterCourier } from '../../types/letter-courier.types';
import type { HelperGlance } from '../../types/letter-helper.types';
import { LetterHelper } from '../letter-helper/LetterHelper';
import { EnvelopeBack } from './EnvelopeBack';
import { EnvelopeFront } from './EnvelopeFront';
import { InkMark } from './InkMark';
import { Stamper } from './Stamper';
import { WaxSeal } from './WaxSeal';

type Props = {
  isSending: boolean;
  isShipping: boolean;
  signedOn: Date | undefined;
  glance: HelperGlance;
  courier: LetterCourier;
  draft?: ContactLetter;
};

export function LetterForm({
  isSending,
  isShipping,
  signedOn,
  glance,
  courier,
  draft,
}: Props) {
  const { form, formRef } = useLetterForm(courier, draft);

  return (
    <ContactTransition>
      <div data-part="scene" className="letter-scene relative z-10 w-full">
        <div aria-hidden data-part="shadow" className="letter-shadow" />
        <LetterHelper glance={glance}>
          <form
            ref={formRef}
            noValidate
            inert={isShipping}
            data-part="envelope"
            className="letter-envelope relative isolate"
            onSubmit={event => {
              event.preventDefault();
              void form.handleSubmit();
            }}
          >
            <EnvelopeBack />
            <div className="letter-sleeve">
              <div data-part="letter" className="letter-paper">
                <InkMark signedOn={signedOn} />
                <Column gap="md">
                  <p className="font-header text-2xl font-semibold">
                    Dear {ownerFirstName},
                  </p>
                  <form.AppField name="message">
                    {field => <field.LetterMessage label="Message" />}
                  </form.AppField>
                  <Grid gap="md" className="sm:grid-cols-2">
                    <form.AppField name="name">
                      {field => (
                        <field.LetterInput
                          label="Your name"
                          autoComplete="name"
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="email">
                      {field => (
                        <field.LetterInput
                          label="Your email"
                          type="email"
                          autoComplete="email"
                        />
                      )}
                    </form.AppField>
                  </Grid>
                </Column>
              </div>
            </div>
            <EnvelopeFront />
            <div className="letter-pocket-face">
              <Button
                type="submit"
                data-part="send"
                size="pill"
                disabled={isSending}
                focusableWhenDisabled
              >
                {isSending && <Spinner data-icon="inline-start" />}
                {isSending ? 'Sending' : 'Send letter'}
              </Button>
            </div>
            <WaxSeal />
          </form>
        </LetterHelper>
        <Stamper />
      </div>
    </ContactTransition>
  );
}
