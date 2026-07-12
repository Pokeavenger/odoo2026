import argon2 from 'argon2';

/**
 * Verifies a password against its argon2 hash.
 * @param {string} hashedPassword
 * @param {string} plainPassword
 * @returns {Promise<boolean>}
 */
export async function verifyPassword(hashedPassword, plainPassword) {
  return argon2.verify(hashedPassword, plainPassword);
}

/**
 * Hashes a plain text password using argon2.
 * @param {string} plainPassword
 * @returns {Promise<string>}
 */
export async function hashPassword(plainPassword) {
  return argon2.hash(plainPassword);
}
