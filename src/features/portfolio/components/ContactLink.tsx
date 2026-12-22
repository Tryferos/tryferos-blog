import { IconMail } from '@tabler/icons-react';

import { ContactTransition } from '@/components/shared/ContactTransition';
import { Link } from '@/components/shared/Link';
import { contactHref, openLetterTransition } from '@/data/contact.config';

export function ContactLink() {
  return (
    <ContactTransition>
      <Link
        href={contactHref}
        variant="default"
        size="pill"
        prefetch
        transitionTypes={[openLetterTransition]}
      >
        <IconMail aria-hidden data-icon="inline-start" />
        Contact me
      </Link>
    </ContactTransition>
  );
}
