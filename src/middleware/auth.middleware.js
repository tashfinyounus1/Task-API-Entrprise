import { prisma } from '../infrastructure/database/prisma.js';
import { verifyToken } from '../core/security/jwt.js';
import { ApiError } from '../utils/ApiError.js';

export async function protect(req, _res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth?.startsWith('Bearer ')) return next(new ApiError(401, 'Unauthorized'));
    const token = auth.split(' ')[1];
    const decoded = verifyToken(token);
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user || user.deletedAt) return next(new ApiError(401, 'User not found'));
    req.user = user;
    next();
  } catch {
    next(new ApiError(401, 'Invalid or expired token'));
  }
}
