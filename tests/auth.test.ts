import { it, expect } from 'vitest';
import { checks, destination, sessionFailure, validEmail } from '../src/features/auth/policy';
it('aligns registration with the API without blocking legacy login', () => {
  for (const email of ['user@example.c', 'user@example.123']) {
    expect(validEmail(email, true)).toBe(false);
    expect(validEmail(email, false)).toBe(true);
  }
  expect(validEmail('a..b@example.org', true)).toBe(false);
  expect(validEmail(' A.B+test@example.org ', true)).toBe(true);
});
it('checks all four password requirements without trimming', () => {
  expect(checks(' Aa12345')).toEqual([true, true, true, true]);
  expect(checks('abcdefg')).toEqual([false, false, true, false]);
});
it('allows only registered internal destinations for the role', () => {
  for (const path of ['https://example.org', '//example.org', '/admin/dashboard', '/login', null])
    expect(destination('USER', path)).toBe('/dashboard');
  expect(destination('ADMIN', '/dashboard')).toBe('/admin/dashboard');
  expect(destination('ADMIN', '/admin/dashboard?status=ACTIVE')).toBe(
    '/admin/dashboard?status=ACTIVE',
  );
});
it('distinguishes authorization, login failure, lock and expiry', () => {
  expect(sessionFailure(403, 'AUTH_FORBIDDEN')).toBe(null);
  expect(sessionFailure(401, 'AUTH_INVALID_CREDENTIALS')).toBe(null);
  expect(sessionFailure(403, 'ACCOUNT_LOCKED')).toBe('locked');
  expect(sessionFailure(401, 'AUTH_TOKEN_EXPIRED')).toBe('expired');
});
