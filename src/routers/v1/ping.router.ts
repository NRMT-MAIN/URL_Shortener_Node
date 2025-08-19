import express, { Request, Response, response } from "express"

const pingRouter = express.Router() ; 

pingRouter.get("/" , (req : Request , res : Response) => {
    res.send("Pong!") ;
    console.log("Ping request received") ;
}) ;

export default pingRouter ; 