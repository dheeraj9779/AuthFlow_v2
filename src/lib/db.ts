import { MongoClient } from "mongodb";
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI || ''

/** 1) Connect mongoose (for your models) */
export async function connectMongoose(){
    if(mongoose.connection.readyState === 1) return mongoose;
    await mongoose.connect(MONGO_URI);
    return mongoose
}



/** 2A) Recommended: Create a separate native client for Better Auth's adapter */
let nativeClient: MongoClient | null = null;
let nativeClientConnected = false;

export async function getNativeClient() {
  if (nativeClient && nativeClientConnected) {
   // already connected
    return nativeClient;
  }
  nativeClient = new MongoClient(MONGO_URI);
  await nativeClient.connect();
  nativeClientConnected = true;
  return nativeClient;
}

export async function closeNativeClient() {
  if (!nativeClient) return;
  await nativeClient.close();
  nativeClient = null;
  nativeClientConnected = false;
}


