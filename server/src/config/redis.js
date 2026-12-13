import { createClient } from 'redis';
import { RedisStore } from 'connect-redis';

const redisClient = createClient({
    url: 'redis://localhost:6379'
});

export const redisStore = new RedisStore({
    client: redisClient
});

redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err);
});

export const connectRedis = async () => {
    await redisClient.connect();

    console.log('Redis connected:', redisClient.isReady)
};
