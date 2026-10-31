import { Queue } from 'bullmq';
import {Redis} from 'ioredis';

// For the producer (Queue), maxRetriesPerRequest uses the default value (20), so it can fail quickly when Redis is unavailable
export const connection = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null, // Worker must be set to null, Queue can also use this configuration
});

export const emailQueue = new Queue('email', { connection });