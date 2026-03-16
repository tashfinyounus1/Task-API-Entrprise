import { Worker } from 'bullmq';
import { redis } from '../infrastructure/cache/redis.js';

const worker = new Worker('email', async (job) => {
  console.log('[email-worker] sending', job.name, job.data);
}, { connection: redis });

worker.on('completed', (job) => console.log('completed', job.id));
worker.on('failed', (job, err) => console.error('failed', job?.id, err.message));
