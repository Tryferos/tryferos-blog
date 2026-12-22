import type { Metadata } from 'next';

import { ownerName } from '@/data/site.config';
import { ContactScreen } from '@/features/contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Write ${ownerName} a letter.`,
};

export default function ContactPage() {
  return <ContactScreen />;
}
