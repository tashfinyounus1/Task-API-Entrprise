import { httpRequestsTotal } from '../core/metrics/metrics.js';

export const metricsMiddleware = (req, res, next) => {
  res.on('finish', () => {
    httpRequestsTotal.inc({
      method: req.method,
      route: req.route?.path || req.path,
      status: String(res.statusCode)
    });
  });
  next();
};
