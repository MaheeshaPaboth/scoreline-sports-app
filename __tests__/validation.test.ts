import { z } from 'zod';

const loginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

describe('Login Validation Schema', () => {
  it('passes with valid username and password', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: 'password123' });
    expect(result.success).toBe(true);
  });

  it('fails when username is shorter than 3 characters', () => {
    const result = loginSchema.safeParse({ username: 'ab', password: 'password123' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Username must be at least 3 characters');
    }
  });

  it('fails when password is shorter than 6 characters', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: '123' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Password must be at least 6 characters');
    }
  });
});

