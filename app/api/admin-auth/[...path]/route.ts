import { getAdminAuth } from "@/lib/admin/auth";
import { readAdminAuthConfig } from "@/lib/admin/auth-config";
import { reservePasswordAttempt } from "@/lib/admin/login-limiter";

const publicAuthOperations = new Set([
  "sign-in/email",
  "sign-out",
  "revoke-sessions",
  "two-factor/enable",
  "two-factor/verify-totp",
  "two-factor/verify-backup-code",
]);

type Context = { params: Promise<{ path: string[] }> };

export async function POST(request: Request, { params }: Context) {
  const route = (await params).path.join("/");
  if (!publicAuthOperations.has(route))
    return new Response(null, { status: 404 });
  const auth = await getAdminAuth();
  if (!auth)
    return Response.json(
      { message: "Dashboard authentication is not configured." },
      { status: 503 },
    );
  if (route !== "sign-in/email") return auth.handler(request);

  const config = readAdminAuthConfig()!;
  const origin = request.headers.get("origin");
  if (origin && origin !== config.baseURL)
    return new Response(null, { status: 403 });
  if (Number(request.headers.get("content-length") ?? 0) > 8192) {
    return new Response(null, { status: 413 });
  }
  const credentials: unknown = await request
    .clone()
    .json()
    .catch(() => null);
  const email =
    credentials &&
    typeof credentials === "object" &&
    "email" in credentials &&
    typeof credentials.email === "string"
      ? credentials.email.trim().slice(0, 254)
      : "";
  if (!email) return auth.handler(request);

  const attempt = await reservePasswordAttempt(email, config.secret);
  if (!attempt.allowed)
    return Response.json(
      { message: "Too many attempts. Try again later." },
      { status: 429, headers: { "Retry-After": "900" } },
    );
  const response = await auth.handler(request);
  if (response.ok) await attempt.reset().catch(() => undefined);
  return response;
}
