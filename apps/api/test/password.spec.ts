import { describe, expect, it } from 'vitest';
import { hashPassword, verifyPassword } from '../src/modules/auth/password';

describe('password hashing', () => {
  it('does not store the real password', async () => {
    const stored = await hashPassword('my-password');
    expect(stored).not.toContain('my-password');
  });

  it('gives a different result each time, even for the same password', async () => {
    const first = await hashPassword('my-password');
    const second = await hashPassword('my-password');
    expect(first).not.toBe(second);
  });

  it('accepts the correct password', async () => {
    const stored = await hashPassword('my-password');
    expect(await verifyPassword('my-password', stored)).toBe(true);
  });

  it('rejects a wrong password', async () => {
    const stored = await hashPassword('my-password');
    expect(await verifyPassword('wrong-password', stored)).toBe(false);
  });

  it('rejects a damaged stored value', async () => {
    expect(await verifyPassword('my-password', 'not-a-hash')).toBe(false);
  });
});
