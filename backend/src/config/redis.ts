import { createClient, RedisClientType } from 'redis';

let redisClient: RedisClientType;

export const redis = {
  async connect(): Promise<void> {
    redisClient = createClient({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      socket: {
        reconnectStrategy: (retries) => Math.min(retries * 50, 500),
      },
    } as any);

    redisClient.on('error', (err) => {
      console.error('Redis Client Error', err);
    });

    redisClient.on('connect', () => {
      console.log('Redis connected');
    });

    await redisClient.connect();
  },

  async set(key: string, value: string, exSeconds?: number): Promise<void> {
    if (exSeconds) {
      await redisClient.setEx(key, exSeconds, value);
    } else {
      await redisClient.set(key, value);
    }
  },

  async get(key: string): Promise<string | null> {
    return await redisClient.get(key);
  },

  async delete(key: string): Promise<number> {
    return await redisClient.del(key);
  },

  async exists(key: string): Promise<boolean> {
    return (await redisClient.exists(key)) === 1;
  },

  async incr(key: string): Promise<number> {
    return await redisClient.incr(key);
  },

  async decr(key: string): Promise<number> {
    return await redisClient.decr(key);
  },

  async hSet(key: string, field: string, value: string): Promise<number> {
    return await redisClient.hSet(key, field, value);
  },

  async hGet(key: string, field: string): Promise<string | null> {
    return await redisClient.hGet(key, field);
  },

  async hGetAll(key: string): Promise<Record<string, string>> {
    return await redisClient.hGetAll(key);
  },

  async lpush(key: string, value: string): Promise<number> {
    return await redisClient.lPush(key, value);
  },

  async rpop(key: string): Promise<string | null> {
    return await redisClient.rPop(key);
  },

  async lrange(key: string, start: number, stop: number): Promise<string[]> {
    return await redisClient.lRange(key, start, stop);
  },

  async flushAll(): Promise<void> {
    await redisClient.flushAll();
  },

  async disconnect(): Promise<void> {
    await redisClient.disconnect();
  },
};
