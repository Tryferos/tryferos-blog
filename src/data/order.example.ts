import type { OrderItem } from '@/types/reward-scene.types';

const items: OrderItem[] = [
  {
    name: 'Linen overshirt',
    detail: 'Sand · M',
    price: '$58.00',
    tone: 'bg-amber-200',
  },
  {
    name: 'Canvas tote',
    detail: 'Olive',
    price: '$26.00',
    tone: 'bg-lime-700/60',
  },
];

export const orderExample = {
  store: 'Examply',
  customer: 'Alex',
  email: 'alex@example.com',
  card: '•••• 4242',
  expiry: '12/28',
  address: '14 Elm St, Portland',
  number: '#4821',
  arrival: 'Arrives Friday, Mar 14',
  total: '$84.00',
  items,
  urls: {
    checkout: 'example.com/checkout',
    order: 'example.com/orders/4821',
  },
};
