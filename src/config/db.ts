import mongoose from "mongoose";
import { dbConfig } from ".";


export async function connectToDatabase() {
    try {
        await mongoose.connect(dbConfig.URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}