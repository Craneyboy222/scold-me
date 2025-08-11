import Redis from 'ioredis';

const redisClient = new Redis();

export const cacheMiddleware = async (req, res, next) => {
  const key = req.originalUrl;
  const cachedResponse = await redisClient.get(key);
  if (cachedResponse) {
    return res.status(200).send(JSON.parse(cachedResponse));
  }
  res.sendResponse = res.send;
  res.send = (body) => {
    redisClient.set(key, JSON.stringify(body), 'EX', 3600);
    res.sendResponse(body);
  };
  next();
};

export const clearCache = (key) => {
  redisClient.del(key);
};
