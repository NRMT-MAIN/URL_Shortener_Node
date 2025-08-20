import dotenv from "dotenv"

type ServerConfig = {
    PORT : number  , 
    REDIS_URL : string , 
    REDIS_COUNTER_KEY : string , 
    BASE_URL : string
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
    REDIS_COUNTER_KEY : process.env.REDIS_COUNTER_KEY || "mykey" , 
    BASE_URL : process.env.BASE_URL || "shortly"
}

export const dbConfig : DBConfig = {
    URI: process.env.DB_URL|| "mongodb://localhost:27017/mydatabase"
}