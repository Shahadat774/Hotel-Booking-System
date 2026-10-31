import {Redis}  from "ioredis";
import { Queue } from 'bullmq';


export const connection = new Redis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: null,
});

export const emailQueue = new Queue('email', { connection });

export async function acquireLock( key: string, ttlMs: number = 50000,): Promise<(() => Promise<void>) | null> {
  const token = crypto.randomUUID();
  const ok = await connection.set(key, token, 'PX', ttlMs, 'NX');
  
 
  if (ok !== 'OK') return null;

  // Lua script: only delete if we still own the lock
  const releaseScript = `
    if redis.call("GET", KEYS[1]) == ARGV[1] then
      return redis.call("DEL", KEYS[1])
    else
      return 0
    end
  `;

  return async () => {
    await connection.eval(releaseScript, 1, key, token);
  };
}