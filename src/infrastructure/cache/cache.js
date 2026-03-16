import { redis } from './redis.js';

export async function getCache(key) {
  const value = await redis.get(key);
  return value ? JSON.parse(value) : null;
}
export async function setCache(key, value, ttlSeconds) {
  await redis.set(key, JSON.stringify(value), 'EX', ttlSeconds);
}
export async function delByPrefix(prefix) {
  const keys = await redis.keys(`${prefix}*`);
  if (keys.length) await redis.del(...keys);
}
