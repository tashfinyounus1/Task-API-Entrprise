import { eventBus } from './eventBus.js';
import { emailQueue } from '../../infrastructure/queue/queues.js';

export function registerDomainEvents() {
  eventBus.on('user.registered', async ({ email, name }) => {
    await emailQueue.add('welcome-email', { email, name });
  });

  eventBus.on('task.created', async ({ assigneeEmail, title }) => {
    if (assigneeEmail) {
      await emailQueue.add('task-assigned-email', { email: assigneeEmail, title });
    }
  });
}
