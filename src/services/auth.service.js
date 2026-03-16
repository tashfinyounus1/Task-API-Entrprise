import bcrypt from 'bcryptjs';
import { prisma } from '../infrastructure/database/prisma.js';
import { eventBus } from '../core/events/eventBus.js';
import { ApiError } from '../utils/ApiError.js';
import { randomToken, sha256, signAccessToken, signRefreshToken, verifyToken } from '../core/security/jwt.js';

export async function registerUser({ name, email, password }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new ApiError(409, 'Email already in use');

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, passwordHash, emailVerified: true }
  });

  eventBus.emit('user.registered', { email: user.email, name: user.name });
  return buildAuthPayload(user);
}

export async function loginUser(email, password) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || user.deletedAt) throw new ApiError(401, 'Invalid credentials');
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new ApiError(401, 'Invalid credentials');
  return buildAuthPayload(user);
}

async function buildAuthPayload(user) {
  const accessToken = signAccessToken({ userId: user.id, role: user.role });
  const opaqueRefresh = randomToken();
  const refreshJwt = signRefreshToken({ userId: user.id, jti: opaqueRefresh });
  const tokenHash = sha256(refreshJwt);

  await prisma.refreshToken.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    }
  });

  const { passwordHash, ...safeUser } = user;
  return { user: safeUser, accessToken, refreshToken: refreshJwt };
}

export async function refreshAuthToken(refreshToken) {
  let decoded;
  try { decoded = verifyToken(refreshToken); } catch { throw new ApiError(401, 'Invalid refresh token'); }

  const tokenHash = sha256(refreshToken);
  const record = await prisma.refreshToken.findUnique({ where: { tokenHash } });
  if (!record || record.revokedAt || record.expiresAt < new Date()) throw new ApiError(401, 'Refresh token revoked or expired');

  await prisma.refreshToken.update({
    where: { tokenHash },
    data: { revokedAt: new Date() }
  });

  const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
  if (!user) throw new ApiError(401, 'User not found');
  return buildAuthPayload(user);
}

export async function logoutUser(refreshToken) {
  const tokenHash = sha256(refreshToken);
  const existing = await prisma.refreshToken.findUnique({ where: { tokenHash } });
  if (existing) {
    await prisma.refreshToken.update({ where: { tokenHash }, data: { revokedAt: new Date() } });
  }
  return { success: true };
}
