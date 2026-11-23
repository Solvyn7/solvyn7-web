import "server-only";
import {
  Schema,
  model,
  models,
  type InferSchemaType,
  type Model,
} from "mongoose";

const options = { timestamps: true, strict: "throw" } as const;
const reference = Schema.Types.ObjectId;

function register<T extends Schema>(
  name: string,
  collection: string,
  schema: T,
) {
  return (
    (models[name] as Model<InferSchemaType<T>> | undefined) ??
    model<InferSchemaType<T>>(name, schema, collection)
  );
}

export const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, required: true },
    passwordHash: { type: String, select: false },
    authProviderId: String,
    role: {
      type: String,
      enum: ["owner", "admin", "editor", "viewer"],
      required: true,
    },
    twoFactorEnabled: { type: Boolean, default: false },
    lastLoginAt: Date,
    status: String,
  },
  options,
);

export const inquirySchema = new Schema(
  {
    type: {
      type: String,
      enum: ["contact", "project", "press", "partnership"],
      required: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    company: String,
    service: String,
    budgetRange: String,
    timeline: String,
    topic: String,
    links: [String],
    message: { type: String, required: true },
    sourcePage: String,
    status: {
      type: String,
      enum: [
        "new",
        "in_progress",
        "replied",
        "qualified",
        "won",
        "lost",
        "spam",
        "archived",
      ],
      default: "new",
    },
    assigneeId: reference,
    notes: [{ body: String, authorId: reference, at: Date }],
    consent: { text: String, version: String, at: Date },
    spamScore: Number,
  },
  options,
);
inquirySchema.index({ status: 1, createdAt: -1 });

const subscriberSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "active", "unsubscribed"],
      default: "pending",
    },
    source: String,
    consent: { text: String, at: Date },
    providerId: String,
    lastSyncedAt: Date,
    confirmationDigest: String,
    confirmationExpiresAt: Date,
    unsubscribeDigest: String,
  },
  options,
);

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    oneLiner: String,
    description: String,
    status: {
      type: String,
      enum: [
        "concept",
        "building",
        "coming_soon",
        "early_access",
        "live",
        "paused",
        "retired",
      ],
      default: "building",
    },
    logoAssetId: reference,
    screenshots: [reference],
    features: [String],
    audience: String,
    productUrl: String,
    earlyAccessUrl: String,
    launchDate: Date,
    order: Number,
    visible: { type: Boolean, default: false },
    deletedAt: Date,
    isPlaceholder: { type: Boolean, default: false },
    caseStudyId: reference,
  },
  options,
);

const caseStudySchema = new Schema(
  {
    productId: { type: reference, required: true },
    sections: [{ key: String, body: String, isPlaceholder: Boolean }],
    published: { type: Boolean, default: false },
    publishedAt: Date,
  },
  options,
);

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: String,
    body: String,
    coverAssetId: reference,
    category: String,
    tags: [String],
    authorId: reference,
    status: {
      type: String,
      enum: ["draft", "scheduled", "published"],
      default: "draft",
    },
    publishAt: Date,
    seo: { title: String, description: String },
    versions: [{ title: String, excerpt: String, body: String, at: Date }],
  },
  options,
);

const jobSchema = new Schema(
  {
    title: { type: String, required: true },
    type: String,
    location: String,
    description: String,
    status: { type: String, enum: ["open", "closed"], default: "closed" },
  },
  options,
);

const applicationSchema = new Schema(
  {
    jobId: { type: reference, default: null },
    name: { type: String, required: true },
    email: { type: String, required: true },
    links: [String],
    fileAssetId: reference,
    consent: { text: String, version: String, at: Date },
    status: String,
  },
  options,
);

const mediaAssetSchema = new Schema(
  {
    filename: { type: String, required: true },
    url: { type: String, required: true },
    mimeType: String,
    size: Number,
    width: Number,
    height: Number,
    alt: String,
    tags: [String],
    folder: String,
    uploadedBy: reference,
  },
  options,
);

const settingsSchema = new Schema(
  {
    siteMode: {
      type: String,
      enum: ["live", "coming_soon"],
      default: "coming_soon",
    },
    contactEmail: String,
    socialUrls: { type: Map, of: String },
    seoDefaults: { title: String, description: String },
    analyticsId: String,
    legalDates: { type: Map, of: Date },
  },
  options,
);

const activityLogSchema = new Schema(
  {
    actorId: reference,
    action: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: reference,
    summary: String,
    ipHash: String,
    at: { type: Date, default: Date.now },
  },
  options,
);

export const User = register("User", "users", userSchema);
export const Inquiry = register("Inquiry", "inquiries", inquirySchema);
export const Subscriber = register(
  "Subscriber",
  "subscribers",
  subscriberSchema,
);
export const Product = register("Product", "products", productSchema);
export const CaseStudy = register("CaseStudy", "caseStudies", caseStudySchema);
export const Post = register("Post", "posts", postSchema);
export const Job = register("Job", "jobs", jobSchema);
export const Application = register(
  "Application",
  "applications",
  applicationSchema,
);
export const MediaAsset = register(
  "MediaAsset",
  "mediaAssets",
  mediaAssetSchema,
);
export const Settings = register("Settings", "settings", settingsSchema);
export const ActivityLog = register(
  "ActivityLog",
  "activityLogs",
  activityLogSchema,
);
