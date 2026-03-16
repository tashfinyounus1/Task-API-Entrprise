import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

export function signAccessToken(payload) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

export function signRefreshToken(payload) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtRefreshExpiresIn });
}

export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret);
}

export function sha256(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

export function randomToken() {
  return crypto.randomBytes(32).toString('hex');
}
