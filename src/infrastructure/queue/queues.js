import { Queue } from 'bullmq';
import { redis } from '../cache/redis.js';

export const emailQueue = new Queue('email', { connection: redis });
