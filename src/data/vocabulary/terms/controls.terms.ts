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
      'Apple generally recommends 44 × 44 pt and Android 48 × 48 dp. WCAG 2.2 AA sets a 24 × 24 CSS px minimum with exceptions for spacing and other cases. AAA generally calls for 44 × 44 CSS px.',
  },
  {
    id: 'components-focus-rings',
    name: 'Focus rings',
    meaning:
      'A visible outline shows where keyboard input goes. On the web, :focus-visible lets the browser decide when to show it.',
  },
  {
    name: 'Checkbox, radio group and switch',
    meaning:
      'Tick several checkboxes for topics, choose one radio option for frequency or flip a switch to mute immediately.',
  },
  {
    name: 'Select vs dropdown menu',
    meaning:
      'A select holds a value such as a country. A menu button opens commands such as Duplicate or Archive.',
  },
  {
    name: 'Context menu',
    meaning:
      'Actions specific to the selected object, often opened with a secondary click. Provide a visible menu button too.',
  },
  {
    id: 'components-combobox-typeahead',
    name: 'Combobox / typeahead',
    meaning:
      'A combobox controls a popup of choices and can be select-only. Typeahead finds matches as you type.',
  },
  {
    name: 'Slider',
    meaning:
      'Drag a thumb along a track or use arrow keys to choose a value in a range.',
  },
  {
    name: 'Disclosure vs accordion',
    meaning:
      'A disclosure opens one hidden section. An accordion groups several, such as FAQ answers that can open independently.',
  },
  {
    name: 'Fieldset and legend',
    meaning:
      'A fieldset groups related inputs. Its legend gives them a shared question like “When should we deliver?”',
  },
  {
    id: 'components-inline-validation',
    name: 'Inline validation',
    meaning:
      'Show errors beside the field once the person has had a chance to finish, then clear them as they correct the input.',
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
      'After a failed submission, focus a list of links to invalid fields. Keep the answers and show each error beside its field too.',
  },
  {
    id: 'components-stepper-wizard',
    name: 'Step indicator vs wizard',
    meaning:
      'A step indicator shows your place in a wizard, a flow across several screens. A numeric stepper changes a value with plus and minus.',
  },
  {
    name: 'Review before submission',
    meaning:
      'Show a summary before committing. Let people change one answer and return directly to the summary.',
  },
];
