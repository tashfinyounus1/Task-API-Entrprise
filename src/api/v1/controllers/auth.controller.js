import { asyncHandler } from '../../../utils/asyncHandler.js';
import { loginUser, logoutUser, refreshAuthToken, registerUser } from '../../../services/auth.service.js';

export const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.validated.body);
  res.status(201).json({ success: true, ...result });
});

export const login = asyncHandler(async (req, res) => {
  const result = await loginUser(req.validated.body.email, req.validated.body.password);
  res.status(200).json({ success: true, ...result });
});

export const refresh = asyncHandler(async (req, res) => {
  const result = await refreshAuthToken(req.validated.body.refreshToken);
  res.status(200).json({ success: true, ...result });
});

export const logout = asyncHandler(async (req, res) => {
  const result = await logoutUser(req.validated.body.refreshToken);
  res.status(200).json(result);
});

export const me = asyncHandler(async (req, res) => {
  const { passwordHash, ...safeUser } = req.user;
  res.status(200).json({ success: true, user: safeUser });
});
