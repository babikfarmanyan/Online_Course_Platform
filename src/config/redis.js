const Redis = require("ioredis");
const { REDIS_URL } = require('../config/env');

const redisClient = new Redis(REDIS_URL, {
    maxRetriesPerRequest: 3,
    lazyConnect: true
});

redisClient.on('error', (err) => {
    console.error('Redis error:', err);
});



async function connectRedis() {
    await redisClient.connect();
    await redisClient.ping();
    console.log('Redis Connected Successfully.');
};

module.exports = {
    redisClient,
    connectRedis,
};