import { Router } from 'express';
import { login, logout, me, refresh, register } from '../controllers/auth.controller.js';
import { authRateLimit } from '../../../middleware/rateLimit.middleware.js';
import { protect } from '../../../middleware/auth.middleware.js';
import { validate } from '../../../middleware/validate.middleware.js';
import { loginSchema, refreshSchema, registerSchema } from '../schemas/auth.schema.js';

const router = Router();

/**
 * @openapi
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 */
router.post('/register', authRateLimit, validate(registerSchema), register);
/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     summary: Login
 */
router.post('/login', authRateLimit, validate(loginSchema), login);
/**
 * @openapi
 * /api/v1/auth/refresh:
 *   post:
 *     summary: Refresh access token
 */
router.post('/refresh', validate(refreshSchema), refresh);
/**
 * @openapi
 * /api/v1/auth/logout:
 *   post:
 *     summary: Logout current session
 */
router.post('/logout', validate(refreshSchema), logout);
/**
 * @openapi
 * /api/v1/auth/me:
 *   get:
 *     summary: Current user profile
 */
router.get('/me', protect, me);

export default router;
