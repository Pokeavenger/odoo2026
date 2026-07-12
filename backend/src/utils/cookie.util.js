import dotenv from 'dotenv';

dotenv.config();

/**
 * Returns options for setting the access token cookie.
 * @returns {object} cookie options
 */
export function getAccessCookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  };
}

/**
 * Returns options for clearing the access token cookie.
 * @returns {object} cookie options
 */
export function getClearCookieOptions() {
  const isProduction = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
  };
}
