import express from "express" 
import { serverConfig } from "./config";
import v1Router from "./routers/v1/index.router";
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { trpcRouter } from "./routers/trpc";
import { redirectHandeler } from "./controllers/url.controller";
import { connectToDatabase } from "./config/db";
import { initRedis } from "./config/redis";

const app = express() ; 

app.use(express.json()) ; 
app.use("/api/v1" , v1Router) ; 
app.use("/trpc" , createExpressMiddleware({
    router : trpcRouter
}))
app.get('/:shortUrl', redirectHandeler) ; 


app.listen(serverConfig.PORT , async () => {
    console.log("Server is running on PORT :" , serverConfig.PORT) ;  
    await connectToDatabase() ; 
    await initRedis() ; 
})