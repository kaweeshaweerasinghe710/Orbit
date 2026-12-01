import { loginSchema, registerSchema } from '../authSchemas';

const firstError = (result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }) =>
  result.error?.issues.map(i => `${i.path.join('.')}: ${i.message}`);

describe('loginSchema', () => {
  it('accepts valid credentials and trims the username', () => {
    const result = loginSchema.safeParse({ username: '  emilys ', password: 'emilyspass' });
    expect(result.success).toBe(true);
    expect(result.data?.username).toBe('emilys');
  });

  it('requires both fields', () => {
    const result = loginSchema.safeParse({ username: '', password: '' });
    expect(result.success).toBe(false);
    expect(firstError(result)).toEqual([
      'username: Username is required',
      'password: Password is required',
    ]);
  });

  it('rejects a short password', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: '123' });
    expect(firstError(result)).toEqual([
      'password: Password must be at least 6 characters',
    ]);
  });
});

describe('registerSchema', () => {
  const valid = {
    firstName: 'Ada',
    lastName: 'Lovelace',
    username: 'ada.l',
    email: 'ada@example.com',
    password: 'orbit2026',
    confirmPassword: 'orbit2026',
  };

  it('accepts a valid registration', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = registerSchema.safeParse({ ...valid, email: 'ada@' });
    expect(firstError(result)).toEqual(['email: Enter a valid email address']);
  });

  it('requires a letter and a number in the password', () => {
    const result = registerSchema.safeParse({
      ...valid,
      password: 'abcdefgh',
      confirmPassword: 'abcdefgh',
    });
    expect(firstError(result)).toEqual(['password: Password must contain a number']);
  });

  it('flags mismatched passwords on confirmPassword', () => {
    const result = registerSchema.safeParse({ ...valid, confirmPassword: 'different1' });
    expect(firstError(result)).toEqual(['confirmPassword: Passwords do not match']);
  });

  it('rejects usernames with spaces or symbols', () => {
    const result = registerSchema.safeParse({ ...valid, username: 'ada lovelace!' });
    expect(firstError(result)).toEqual([
      'username: Use only letters, numbers, dots and underscores',
    ]);
  });
});
