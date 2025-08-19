import mongoose, { Document, Schema } from "mongoose";

export interface IUrl extends Document {
    originalURL : string ; 
    shortURL : string ; 
    clicks : number ;
    createdAt : Date ;  
    updatedAt : Date ; 
}

const urlSchema  = new Schema<IUrl>({
    originalURL : { type : "String" , required : true} , 
    shortURL: { type: String, required: true, unique: true, index: true },
    clicks: { type: Number, default: 0 }
} , {timestamps : true}) ; 

urlSchema.index({ createdAt: -1});

export const Url = mongoose.model<IUrl>('Url', urlSchema);