import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Issues an access token signed with JWT_ACCESS_SECRET, valid for 7 days.
 * @param {object} payload - { id: user_id, role: role_name, email }
 * @returns {string} - Signed JWT
 */
export function issueAccessToken(payload) {
  if (!process.env.JWT_ACCESS_SECRET) {
    throw new Error('JWT_ACCESS_SECRET is not defined in environment variables');
  }
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, { expiresIn: '7d' });
}
