import mongoose from "mongoose";

async function seed() {
  if (
    process.env.VERCEL_ENV === "production" ||
    process.env.ALLOW_DASHBOARD_DEMO_SEED !== "1"
  ) {
    throw new Error(
      "Set ALLOW_DASHBOARD_DEMO_SEED=1 only for an intended development or preview database.",
    );
  }
  if (!process.env.MONGODB_URI)
    throw new Error("Set MONGODB_URI before seeding.");
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  });
  try {
    const database = mongoose.connection.db;
    const now = new Date();
    await database.collection("posts").updateOne(
      { slug: "dashboard-demo-announcement" },
      {
        $setOnInsert: {
          slug: "dashboard-demo-announcement",
          title: "[DUMMY] Studio announcement",
          body: "Sample announcement layout for dashboard review.",
          category: "Announcements",
          status: "draft",
          isPlaceholder: true,
          createdAt: now,
          updatedAt: now,
        },
      },
      { upsert: true },
    );
    const product = await database
      .collection("products")
      .findOne({ slug: "workup" });
    if (product)
      await database.collection("caseStudies").updateOne(
        { productId: product._id },
        {
          $setOnInsert: {
            productId: product._id,
            productSlug: product.slug,
            published: false,
            sections: [
              {
                key: "results",
                body: "Results will be added after launch.",
                isPlaceholder: true,
              },
            ],
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true },
      );
    console.log(
      "Flagged dashboard drafts seeded without overwriting existing records.",
    );
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch((error) => {
  console.error(
    error instanceof Error && /^(Set |MongoDB )/.test(error.message)
      ? error.message
      : "Could not seed dashboard draft records.",
  );
  process.exitCode = 1;
});
