"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { loginSchema } from "@/lib/validations/common";

// Only allow same-site relative paths, so ?next= cannot redirect off-site.
function safeNextPath(next: string | null): string {
  if (next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\")) {
    return next;
  }
  return "/dashboard";
}

const REGISTERED_MESSAGES: Record<string, string> = {
  "1": "Account created. Sign in with your email and password.",
  confirm:
    "Account created. Check your email and confirm your address, then sign in.",
};

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const registeredMessage = REGISTERED_MESSAGES[searchParams.get("registered") ?? ""];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const configured = getSupabaseEnv().configured;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid form");
      return;
    }

    if (!configured) {
      setError("Configure Supabase in .env.local before signing in. You can still open the dashboard shell.");
      return;
    }

    if (loading) return;
    setLoading(true);
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword(parsed.data);
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.push(safeNextPath(searchParams.get("next")));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Access your mill workspace securely.</CardDescription>
        </CardHeader>
        <CardContent>
          {!configured ? (
            <p className="mb-4 rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-sm text-warning">
              Supabase env vars are not set. Copy `.env.example` to `.env.local`, then apply
              migrations under `supabase/migrations`.
            </p>
          ) : null}
          {registeredMessage ? (
            <p
              role="status"
              className="mb-4 rounded-md border border-success/30 bg-success/10 px-3 py-2 text-sm text-success"
            >
              {registeredMessage}
            </p>
          ) : null}
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error ? <p className="text-sm text-danger">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>
          <p className="mt-4 text-sm text-muted">
            New here?{" "}
            <Link href="/signup" className="text-teal hover:underline">
              Create an account
            </Link>
          </p>
          {!configured ? (
            <p className="mt-2 text-sm text-muted">
              <Link href="/dashboard" className="text-teal hover:underline">
                Continue to dashboard shell
              </Link>
            </p>
          ) : null}
        </CardContent>
      </Card>
    </main>
  );
}
