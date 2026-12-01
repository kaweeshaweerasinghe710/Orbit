import { z } from 'zod';

const USERNAME_PATTERN = /^[a-zA-Z0-9_.]+$/;
const NAME_PATTERN = /^[\p{L}' -]+$/u;

const name = (label: string) =>
  z
    .string()
    .trim()
    .min(1, { error: `${label} is required`, abort: true })
    .min(2, `${label} must be at least 2 characters`)
    .max(40, `${label} must be at most 40 characters`)
    .regex(NAME_PATTERN, `${label} can only contain letters`);

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, { error: 'Username is required', abort: true })
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(1, { error: 'Password is required', abort: true })
    .min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z
  .object({
    firstName: name('First name'),
    lastName: name('Last name'),
    username: z
      .string()
      .trim()
      .min(1, { error: 'Username is required', abort: true })
      .min(3, 'Username must be at least 3 characters')
      .max(20, 'Username must be at most 20 characters')
      .regex(
        USERNAME_PATTERN,
        'Use only letters, numbers, dots and underscores',
      ),
    email: z
      .string()
      .trim()
      .min(1, { error: 'Email is required', abort: true })
      .pipe(z.email('Enter a valid email address')),
    password: z
      .string()
      .min(1, { error: 'Password is required', abort: true })
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Za-z]/, 'Password must contain a letter')
      .regex(/\d/, 'Password must contain a number'),
    confirmPassword: z.string().min(1, { error: 'Please confirm your password', abort: true }),
  })
  .refine(values => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
