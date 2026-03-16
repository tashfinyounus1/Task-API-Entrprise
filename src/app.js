import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { register } from './core/metrics/metrics.js';
import { metricsMiddleware } from './middleware/metrics.middleware.js';
import { requestId } from './middleware/requestId.middleware.js';
import { httpLogger } from './core/logger/httpLogger.js';
import authRoutes from './api/v1/routes/auth.routes.js';
import projectRoutes from './api/v1/routes/project.routes.js';
import taskRoutes from './api/v1/routes/task.routes.js';
import commentRoutes from './api/v1/routes/comment.routes.js';
import { swaggerServe, swaggerSetup } from './docs/swagger.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';

const app = express();

app.use(requestId);
app.use(httpLogger);
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(metricsMiddleware);

app.get('/health', (_req, res) => res.json({ success: true, message: 'ok' }));
app.get('/metrics', async (_req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
app.use('/api/docs', swaggerServe, swaggerSetup);

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/tasks', taskRoutes);
app.use('/api/v1/comments', commentRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
