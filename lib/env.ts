import "server-only";
import { z } from "zod";

const mongodbUri = z.string().regex(/^mongodb(?:\+srv)?:\/\/.+$/);

export function getMongoUri(): string {
  const result = mongodbUri.safeParse(process.env.MONGODB_URI);
  if (!result.success) {
    throw new Error("Set MONGODB_URI to a MongoDB connection string.");
  }
  return result.data;
}
