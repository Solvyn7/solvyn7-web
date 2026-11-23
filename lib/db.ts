import "server-only";
import mongoose from "mongoose";
import { getMongoUri } from "./env";

const cache = globalThis as typeof globalThis & {
  mongoConnection?: Promise<typeof mongoose>;
};

export function connectToDatabase(): Promise<typeof mongoose> {
  const uri = getMongoUri();
  cache.mongoConnection ??= mongoose
    .connect(uri, { serverSelectionTimeoutMS: 5000 })
    .catch((error: unknown) => {
      delete cache.mongoConnection;
      throw error;
    });
  return cache.mongoConnection;
}
