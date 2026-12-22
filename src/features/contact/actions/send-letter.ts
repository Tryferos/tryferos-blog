'use server';

import { api } from '@convex/_generated/api';
import { fetchMutation } from 'convex/nextjs';
import { Resend } from 'resend';

import {
  type ContactLetter,
  contactLetterSchema,
} from '@/data/contact-letter.schema';
import { contactSender } from '@/data/contact.config';
import { mailEnvironment } from '../lib/environment';

export async function sendLetter(letter: ContactLetter) {
  const { name, email, message } = contactLetterSchema.parse(letter);
  const { apiKey, recipient } = mailEnvironment();

  await fetchMutation(api.contactLetters.reserveDelivery, {
    senderEmail: email,
  });

  const { error } = await new Resend(apiKey).emails.send({
    from: contactSender,
    to: recipient,
    replyTo: email,
    subject: `Letter from ${name}`,
    text: `${message}\n\n${name}\n${email}`,
  });
  if (error) throw new Error(`Resend refused the letter: ${error.message}`);
}
