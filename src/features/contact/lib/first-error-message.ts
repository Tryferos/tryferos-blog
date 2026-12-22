import * as z from 'zod';

const issueSchema = z.object({ message: z.string() });

export function firstErrorMessage(errors: readonly unknown[]) {
  return issueSchema.safeParse(errors[0]).data?.message;
}
