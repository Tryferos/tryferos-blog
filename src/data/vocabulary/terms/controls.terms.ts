import type { Term } from '@/types/vocabulary.types';

export const controlsTerms: Term[] = [
  {
    id: 'components-button-hierarchy',
    name: 'Button hierarchy',
    meaning: 'One primary action, quieter secondary ones.',
  },
  {
    id: 'components-touch-targets-44pt',
    name: 'Target size / touch targets',
    meaning:
      'Give fingers enough room to tap a control without hitting its neighbours.',
  },
  {
    id: 'components-focus-rings',
    name: 'Focus rings',
    meaning: 'A visible outline shows where keyboard input goes.',
  },
  {
    name: 'Checkbox, radio group and switch',
    meaning:
      'Check any number of options, pick one with radio buttons or toggle a setting.',
  },
  {
    name: 'Select vs dropdown menu',
    meaning: 'A select sets a value. A dropdown menu can also offer actions.',
  },
  {
    name: 'Context menu',
    meaning:
      'Actions specific to the selected object, often opened with a secondary click.',
  },
  {
    id: 'components-combobox-typeahead',
    name: 'Combobox / typeahead',
    meaning: 'A combobox offers choices. Typeahead narrows them as you type.',
  },
  {
    name: 'Slider',
    meaning:
      'Drag a thumb along a track or use arrow keys to choose a value in a range.',
  },
  {
    name: 'Disclosure vs accordion',
    meaning: 'A disclosure expands one section. An accordion groups several.',
  },
  {
    name: 'Fieldset and legend',
    meaning: 'A fieldset groups related controls. Its legend names the group.',
  },
  {
    id: 'components-inline-validation',
    name: 'Inline validation',
    meaning:
      'Show errors beside a field after entry and clear them as they’re fixed.',
  },
  {
    id: 'components-input-masks',
    name: 'Input masks',
    meaning:
      'Format input as people type. Allow pasting, deleting and entering equivalent valid formats.',
  },
  {
    name: 'Error summary',
    meaning:
      'After a failed submission, focus a list of links to invalid fields.',
  },
  {
    id: 'components-stepper-wizard',
    name: 'Step indicator vs wizard',
    meaning:
      'An indicator shows progress. A wizard guides you through the steps.',
  },
  {
    name: 'Review before submission',
    meaning: 'Show a summary before committing.',
  },
];
