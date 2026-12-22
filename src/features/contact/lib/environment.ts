import 'server-only';
import * as z from 'zod';

const mailEnvironmentSchema = z.object({
  apiKey: z.string().min(1),
  recipient: z.email(),
});

export function mailEnvironment() {
  return mailEnvironmentSchema.parse({
    apiKey: process.env.RESEND_API_KEY,
    recipient: process.env.CONTACT_RECIPIENT_EMAIL,
  });
}
