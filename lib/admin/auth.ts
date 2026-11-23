import "server-only";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { connectToDatabase } from "@/lib/db";
import { createAdminAuth, readAdminAuthConfig } from "./auth-config";
import {
  can,
  isStudioRole,
  requiresTwoFactor,
  type Permission,
  type StudioRole,
} from "./permissions";

let instance: Promise<ReturnType<typeof createAdminAuth>> | undefined;

export async function getAdminAuth() {
  const config = readAdminAuthConfig();
  if (!config) return null;

  instance ??= (async () => {
    const connection = (await connectToDatabase()).connection;
    const db = connection.db;
    if (!db) throw new Error("Admin database unavailable.");
    await Promise.all([
      db.collection("adminUsers").createIndex({ email: 1 }, { unique: true }),
      db
        .collection("adminSessions")
        .createIndex({ token: 1 }, { unique: true }),
      db
        .collection("adminAuthRateLimits")
        .createIndex({ key: 1 }, { unique: true }),
    ]);
    return createAdminAuth(db, connection.getClient(), config);
  })().catch((error: unknown) => {
    instance = undefined;
    throw error;
  });
  return instance;
}

export type Actor = {
  id: string;
  email: string;
  name: string;
  role: StudioRole;
  twoFactorEnabled: boolean;
};

export const getActor = cache(async (): Promise<Actor | null> => {
  const auth = await getAdminAuth();
  if (!auth) return null;
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });
  const user = session?.user;
  if (!user || user.banned || !isStudioRole(user.studioRole)) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.studioRole,
    twoFactorEnabled: user.twoFactorEnabled === true,
  };
});

export function needsEnrollment(actor: Actor) {
  return requiresTwoFactor(actor.role) && !actor.twoFactorEnabled;
}

export async function requireActor(permission?: Permission) {
  const actor = await getActor();
  if (!actor) redirect("/admin/sign-in");
  if (needsEnrollment(actor)) redirect("/admin/security");
  if (permission && !can(actor.role, permission)) notFound();
  return actor;
}
