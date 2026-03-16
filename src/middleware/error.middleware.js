export function notFound(_req, _res, next) {
  next({ statusCode: 404, message: 'Route not found' });
}
export function errorHandler(err, req, res, _next) {
  res.status(err.statusCode || 500).json({
    success: false,
    requestId: req.id,
    message: err.message || 'Internal server error',
    details: err.details || null
  });
}
