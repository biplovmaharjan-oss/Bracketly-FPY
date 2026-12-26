import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

const SALT_BYTES = 16;
const HASH_BYTES = 64;

// How much work each hash takes. Slower hashing makes guessing passwords harder.
const COST = { N: 16384, r: 8, p: 5 };

function runScrypt(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, HASH_BYTES, COST, (error, hash) => {
      if (error) reject(error);
      else resolve(hash);
    });
  });
}

// Returns "salt:hash". This is what gets saved, never the password itself.
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_BYTES);
  const hash = await runScrypt(password, salt);
  return `${salt.toString('hex')}:${hash.toString('hex')}`;
}

// Hashes the typed password with the saved salt and compares the two hashes.
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [saltHex, hashHex] = stored.split(':');
  if (!saltHex || !hashHex) return false;

  const savedHash = Buffer.from(hashHex, 'hex');
  if (savedHash.length !== HASH_BYTES) return false;

  const typedHash = await runScrypt(password, Buffer.from(saltHex, 'hex'));
  return timingSafeEqual(savedHash, typedHash);
}
