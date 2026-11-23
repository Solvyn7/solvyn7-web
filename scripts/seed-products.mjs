import { readFileSync } from "node:fs";
import mongoose from "mongoose";

async function seed() {
  if (!process.env.MONGODB_URI)
    throw new Error("Set MONGODB_URI before seeding.");
  const products = JSON.parse(
    readFileSync(new URL("../content/products.json", import.meta.url), "utf8"),
  );
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const collection = mongoose.connection.db.collection("products");
    await collection.createIndex({ slug: 1 }, { unique: true });
    await collection.bulkWrite(
      products.map((product) => ({
        updateOne: {
          filter: { slug: product.slug },
          update: {
            $setOnInsert: {
              ...product,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          },
          upsert: true,
        },
      })),
    );
    console.log("Product seed applied without overwriting existing records.");
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch(() => {
  console.error("Could not seed products. Check the MongoDB configuration.");
  process.exitCode = 1;
});
