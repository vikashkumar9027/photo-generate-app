import jwt from 'jsonwebtoken';
import { logger } from './logger';

const secret = process.env.JWT_SECRET || 'supersecretjwt';
const expiresIn = '7d';

export function signJwt(payload: object) {
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyJwt<T = any>(token: string): T | null {
  try {
    return jwt.verify(token, secret) as T;
  } catch (error) {
    logger.error('JWT verification failed: %o', error);
    return null;
  }
}
