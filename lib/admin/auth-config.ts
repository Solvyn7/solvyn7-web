import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { admin, twoFactor } from "better-auth/plugins";
import type { Db, MongoClient } from "mongodb";

export function readAdminAuthConfig() {
  const origin = process.env.ADMIN_AUTH_URL;
  const secret = process.env.ADMIN_AUTH_SECRET;
  if (!origin || !secret || secret.length < 32 || !process.env.MONGODB_URI)
    return null;
  const url = new URL(origin);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (
    (url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  )
    throw new Error(
      "ADMIN_AUTH_URL must be an HTTPS origin, or a loopback HTTP origin for development.",
    );
  return { baseURL: url.origin, secret };
}

export function createAdminAuth(
  database: Db,
  client: MongoClient,
  { baseURL, secret }: NonNullable<ReturnType<typeof readAdminAuthConfig>>,
) {
  return betterAuth({
    appName: "SOLVYN7",
    baseURL,
    basePath: "/api/admin-auth",
    secret,
    trustedOrigins: [baseURL],
    database: mongodbAdapter(database, { client }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      minPasswordLength: 14,
      maxPasswordLength: 128,
    },
    user: {
      modelName: "adminUsers",
      additionalFields: {
        studioRole: {
          type: "string",
          required: true,
          defaultValue: "viewer",
          input: false,
        },
      },
    },
    session: {
      modelName: "adminSessions",
      expiresIn: 12 * 60 * 60,
      updateAge: 60 * 60,
    },
    account: { modelName: "adminAccounts" },
    verification: { modelName: "adminVerifications" },
    rateLimit: {
      enabled: true,
      storage: "database",
      modelName: "adminAuthRateLimits",
      customRules: { "/sign-in/email": { window: 900, max: 8 } },
    },
    advanced: {
      cookiePrefix: "solvyn7-admin",
      ipAddress: {
        ipAddressHeaders:
          process.env.VERCEL === "1" ? ["x-vercel-forwarded-for"] : [],
      },
    },
    plugins: [
      admin(),
      twoFactor({
        issuer: "SOLVYN7 Studio",
        trustDeviceMaxAge: 0,
        skipVerificationOnEnable: false,
      }),
    ],
  });
}
