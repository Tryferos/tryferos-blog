import { definePreview } from '@storybook/nextjs-vite';
import { createElement } from 'react';
import { sb } from 'storybook/test';

import { fontVariables } from '@/data/site.fonts';
import { StoryShell } from './StoryShell';

import '@/app/globals.css';

sb.mock(import('../src/features/contact/actions/send-letter.ts'));

const fontClassNames = Object.values(fontVariables).flatMap(names =>
  names.split(' '),
);
document.documentElement.classList.add(...fontClassNames, 'antialiased');

export default definePreview({
  addons: [],
  parameters: {
    layout: 'fullscreen',
    nextjs: { appDirectory: true },
    backgrounds: { disable: true },
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        icon: 'mirror',
        items: ['light', 'dark', 'system'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, { globals }) =>
      createElement(StoryShell, {
        theme: String(globals.theme),
        story: story(),
      }),
  ],
});
