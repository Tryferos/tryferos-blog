import type { Term } from '@/types/vocabulary.types';

export const gamificationTerms: Term[] = [
  {
    name: 'Order completed',
    meaning:
      'The moment right after paying that confirms the order went through, then shows what happens next.',
    breakdown: { scene: 'order-completed' },
  },
];
