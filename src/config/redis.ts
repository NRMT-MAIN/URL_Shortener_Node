import { createClient } from "redis";
import { serverConfig } from ".";

export const redisClient = createClient({
    url : serverConfig.REDIS_URL
})

redisClient.on("error" , (err) => {
    console.log("Redis error :" , err)
})

redisClient.on("success" , () => {
    console.log("Redis connected!")
})

export async function initRedis() {
    try {
        await redisClient.connect();
        console.log("Redis connected!")
    } catch (error) {
        console.error("Redis connection error", error);
        throw error;
    }
}

export async function closeRedis() {
    await redisClient.quit();
}