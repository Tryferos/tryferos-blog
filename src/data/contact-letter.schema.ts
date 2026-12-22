import * as z from 'zod';

const limits = { name: 80, email: 254, message: 4000 };

function tooLong(limit: number) {
  return `Keep it under ${String(limit)} characters`;
}

export const contactLetterSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, 'The letter is still blank')
    .max(limits.message, tooLong(limits.message)),
  name: z
    .string()
    .trim()
    .min(1, 'Sign the letter with your name')
    .max(limits.name, tooLong(limits.name))
    .regex(/^[^\r\n]*$/, 'Keep your name on one line'),
  email: z
    .string()
    .trim()
    .max(limits.email, tooLong(limits.email))
    .pipe(z.email('Enter an email I can reply to')),
});

export type ContactLetter = z.infer<typeof contactLetterSchema>;
