"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/fields";

type Mode = "password" | "totp" | "backup" | "enroll" | "enrollment-code";
type AuthResponse = {
  twoFactorRedirect?: boolean;
  totpURI?: string;
  backupCodes?: string[];
  message?: string;
};

async function callAuth(path: string, body: Record<string, string> = {}) {
  const response = await fetch(`/api/admin-auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as AuthResponse;
  if (!response.ok)
    throw new Error(
      response.status === 429
        ? "Too many attempts. Try again later."
        : "We couldn’t verify these details. Try again.",
    );
  return data;
}

export function AdminAuthForm({
  enrollment = false,
}: {
  enrollment?: boolean;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(enrollment ? "enroll" : "password");
  const [totpUri, setTotpUri] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      if (mode === "password") {
        const data = await callAuth("sign-in/email", {
          email: String(form.get("email")),
          password: String(form.get("password")),
        });
        if (data.twoFactorRedirect) {
          setMode("totp");
          return;
        }
      } else if (mode === "enroll") {
        const data = await callAuth("two-factor/enable", {
          password: String(form.get("password")),
        });
        if (!data.totpURI)
          throw new Error("Couldn’t start authenticator setup.");
        setTotpUri(data.totpURI);
        setBackupCodes(data.backupCodes ?? []);
        setMode("enrollment-code");
        return;
      } else {
        await callAuth(
          mode === "backup"
            ? "two-factor/verify-backup-code"
            : "two-factor/verify-totp",
          { code: String(form.get("code")) },
        );
      }
      router.replace("/admin");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again.",
      );
    } finally {
      setPending(false);
    }
  }

  const enterPassword = mode === "password" || mode === "enroll";
  const manualKey = totpUri
    ? new URL(totpUri).searchParams.get("secret")
    : null;

  return (
    <form key={mode} onSubmit={submit} className="grid gap-4">
      {message && <p role="alert">{message}</p>}
      {mode === "password" && (
        <Input
          name="email"
          label="Email"
          type="email"
          autoComplete="username"
          required
        />
      )}
      {enterPassword ? (
        <Input
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          maxLength={128}
          required
        />
      ) : (
        <Input
          name="code"
          label={mode === "backup" ? "Backup code" : "Authenticator code"}
          autoComplete="one-time-code"
          inputMode={mode === "backup" ? "text" : "numeric"}
          required
        />
      )}
      {mode === "enrollment-code" && (
        <div className="grid gap-2 rounded-panel border border-border bg-surface p-4 text-small">
          <p>
            Add a time-based account named SOLVYN7 Studio to your authenticator.
            Enter this setup key manually.
          </p>
          <code className="break-all">{manualKey}</code>
          {backupCodes.length > 0 && (
            <>
              <p>Save these one-time recovery codes somewhere private.</p>
              <pre className="whitespace-pre-wrap">
                {backupCodes.join("\n")}
              </pre>
            </>
          )}
        </div>
      )}
      <Button className="w-fit" type="submit" pending={pending}>
        {pending
          ? "Checking…"
          : mode === "enroll"
            ? "Set up authenticator"
            : mode === "password"
              ? "Sign in"
              : "Verify code"}
      </Button>
      {(mode === "totp" || mode === "backup") && (
        <Button
          className="w-fit"
          variant="secondary"
          onClick={() => {
            setMessage("");
            setMode(mode === "totp" ? "backup" : "totp");
          }}
        >
          {mode === "totp" ? "Use a backup code" : "Use authenticator instead"}
        </Button>
      )}
    </form>
  );
}

export function SignOut() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function signOut(everywhere: boolean) {
    setPending(true);
    setMessage("");
    try {
      if (everywhere) await callAuth("revoke-sessions");
      await callAuth("sign-out");
      router.replace("/admin/sign-in");
      router.refresh();
    } catch {
      setMessage("Couldn’t sign out. Try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      {message && <p role="alert">{message}</p>}
      <Button
        variant="secondary"
        pending={pending}
        onClick={() => void signOut(false)}
      >
        Sign out
      </Button>
      <Button
        variant="secondary"
        pending={pending}
        onClick={() => void signOut(true)}
      >
        Sign out everywhere
      </Button>
    </div>
  );
}
