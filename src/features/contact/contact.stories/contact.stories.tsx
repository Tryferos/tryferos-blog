import { mocked, userEvent, within } from 'storybook/test';

import preview from '#storybook/preview';
import { sendLetter } from '../actions/send-letter';
import { LetterSent } from '../components/letter-sent/LetterSent.shared';
import { ContactScreen } from '../index';
import { SceneStudio } from './components/SceneStudio';
import { sampleLetter } from './lib/sample-letter';
import { applyTuning, shippedTuning, tuningControls } from './lib/tuning';

const meta = preview.meta({ title: 'Contact' });

export const Timeline = meta.story({
  args: shippedTuning,
  argTypes: tuningControls,
  parameters: { controls: { expanded: false } },
  render: args => {
    applyTuning(args);
    return <SceneStudio tuning={args} />;
  },
});

export const WriteLetter = meta.story({
  beforeEach: () => {
    mocked(sendLetter).mockResolvedValue();
  },
  render: () => <ContactScreen />,
});

export const SendLetter = meta.story({
  beforeEach: () => {
    mocked(sendLetter).mockResolvedValue();
  },
  render: () => <ContactScreen />,
  play: async ({ canvasElement }) => {
    await fillAndSend(canvasElement);
  },
});

export const SendingFails = meta.story({
  beforeEach: () => {
    mocked(sendLetter).mockRejectedValue(new Error('Offline'));
  },
  render: () => <ContactScreen />,
  play: async ({ canvasElement }) => {
    await fillAndSend(canvasElement);
  },
});

export const LetterOnItsWay = meta.story({
  render: () => <LetterSent onWriteAnother={() => undefined} />,
});

async function fillAndSend(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const user = userEvent.setup({ delay: null });
  await user.type(
    await canvas.findByLabelText('Message'),
    sampleLetter.message,
  );
  await user.type(canvas.getByLabelText('Your name'), sampleLetter.name);
  await user.type(canvas.getByLabelText('Your email'), sampleLetter.email);
  await user.click(canvas.getByRole('button', { name: 'Send letter' }));
}
