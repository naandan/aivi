import { createClient } from 'redis';
import { Task } from './type';

let redis: ReturnType<typeof createClient> | null = null;

async function getRedisClient() {
  if (!redis) {
    redis = createClient({
      url: process.env.REDIS_URL
    }); // buat client
    redis.on('error', (err) => console.error('Redis Client Error', err));
    await redis.connect(); // connect
  }
  return redis;
}

export async function getTasks(userId: string) {
  const client = await getRedisClient();
  const data = await client.get(`tasks:${userId}`);
  return data ? JSON.parse(data) : [];
}

export async function setTasks(userId: string, tasks: Task[]) {
  const client = await getRedisClient();
  await client.set(`tasks:${userId}`, JSON.stringify(tasks));
}
