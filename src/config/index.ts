import dotenv from "dotenv"

type ServerConfig = {
    PORT : number  , 
    REDIS_URL : string , 
    REDIS_COUNTER_KEY : string
}

type DBConfig = {
    URI: string
}

function loadEnv(){
    dotenv.config() ; 
}
loadEnv() ; 

export const serverConfig : ServerConfig  = {
    PORT : Number(process.env.PORT) || 3000 , 
    REDIS_URL : process.env.REDIS_URL || "redis://localhost:6379" , 
    REDIS_COUNTER_KEY : process.env.REDIS_COUNTER_KEY || "mykey"
}

export const dbConfig : DBConfig = {
    URI: process.env.MONGODB_URI || "mongodb://localhost:27017/mydatabase"
}