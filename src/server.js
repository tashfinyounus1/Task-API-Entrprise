import app from './app.js';
import { registerDomainEvents } from './core/events/registerEvents.js';
import { logger } from './core/logger/logger.js';
import { env } from './config/env.js';

registerDomainEvents();

app.listen(env.port, () => {
  logger.info(`Server running on port ${env.port}`);
});
