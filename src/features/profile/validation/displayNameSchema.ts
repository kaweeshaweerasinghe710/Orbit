import { z } from 'zod';

const NAME_PATTERN = /^[\p{L}' -]+$/u;

export const DISPLAY_NAME_MAX = 30;

export const displayNameSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, { error: 'Display name is required', abort: true })
    .min(2, 'Display name must be at least 2 characters')
    .max(DISPLAY_NAME_MAX, `Display name must be at most ${DISPLAY_NAME_MAX} characters`)
    .regex(NAME_PATTERN, 'Display name can only contain letters, spaces, hyphens and apostrophes'),
});

export type DisplayNameFormValues = z.infer<typeof displayNameSchema>;
