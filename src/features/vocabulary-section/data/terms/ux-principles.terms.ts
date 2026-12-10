import type { Term } from '../../types/vocabulary.types';

export const uxPrincipleTerms: Term[] = [
  {
    name: 'Visual hierarchy',
    meaning: 'Size, weight and colour tell people what matters first.',
    prompt: 'Make the price the strongest element; de-emphasise fine print.',
  },
  {
    name: 'Progressive disclosure',
    meaning: 'Show the basics; reveal advanced options on request.',
    prompt: 'Hide advanced settings behind a “More options” toggle.',
  },
  {
    name: 'Affordances / signifiers',
    meaning: 'Cues that show what can be clicked, dragged or typed.',
    prompt: 'Make clickable things look clickable: underline links.',
  },
  {
    name: 'Gestalt principles',
    meaning: 'We see groups, closure and continuity, not separate parts.',
    prompt: 'Use closure and proximity so cards read as one unit.',
  },
  {
    name: "Fitts's law",
    meaning: 'Bigger, closer targets are faster to hit.',
    prompt: 'Make the main button large and near the thumb.',
  },
  {
    name: "Hick's law",
    meaning: 'More choices make decisions slower.',
    prompt: 'Cut the menu to the 5 most-used actions.',
  },
  {
    name: "Jakob's law",
    meaning: 'People expect your site to work like the ones they know.',
    prompt: 'Use familiar patterns: logo top left, cart top right.',
  },
  {
    name: "Miller's law",
    meaning: 'We hold about 7 items in short-term memory; chunk info.',
    prompt: 'Chunk the code into groups of 3–4 characters.',
  },
  {
    name: "Tesler's law",
    meaning: 'Complexity can’t vanish; move it to the system.',
    prompt: 'Infer the city from the postcode instead of asking.',
  },
  {
    name: 'Doherty threshold',
    meaning: 'Responses under ~400ms keep people in flow.',
    prompt: 'Respond within 400ms; show progress if it takes longer.',
  },
  {
    name: 'Recognition over recall',
    meaning: 'Show options instead of making people remember them.',
    prompt: 'Show recent searches under the empty search box.',
  },
  {
    name: 'Mental models',
    meaning: 'What people believe about how the thing works.',
    prompt: 'Match the user’s mental model: folders, not tags.',
  },
  {
    name: 'Information scent',
    meaning: 'Labels that tell people they are on the right path.',
    prompt: 'Write link labels that say where they lead.',
  },
  {
    name: 'Cognitive load',
    meaning: 'The mental effort a screen demands.',
    prompt: 'Reduce cognitive load: one decision per screen.',
  },
  {
    name: 'Sensible defaults',
    meaning: 'Pre-set the choice most people would make.',
    prompt: 'Preselect the most common option.',
  },
  {
    name: 'Error prevention',
    meaning: 'Design so mistakes can’t easily happen.',
    prompt: 'Disable dates in the past in the booking picker.',
  },
  {
    name: 'Forgiving formats',
    meaning: 'Accept input in any reasonable form.',
    prompt: 'Accept “5551234567” and format it as (555) 123-4567.',
  },
  {
    name: 'Peak-end rule',
    meaning: 'People judge an experience by its peak and its end.',
    prompt: 'Make the confirmation screen delightful; it’s the end.',
  },
  {
    name: 'Aesthetic-usability effect',
    meaning: 'Beautiful things feel easier to use.',
    prompt: 'Polish the onboarding; it shapes trust in everything else.',
  },
  {
    name: 'Von Restorff effect',
    meaning: 'The one thing that differs gets remembered.',
    prompt: 'Make the recommended plan visually different.',
  },
  {
    name: 'Goal gradient effect',
    meaning: 'People speed up as they near the finish.',
    prompt: 'Show progress and start it slightly filled: 2 of 10.',
  },
  {
    name: 'Zeigarnik effect',
    meaning: 'Unfinished tasks stick in the mind.',
    prompt: 'Show an incomplete setup checklist: 3 of 5 done.',
  },
];
