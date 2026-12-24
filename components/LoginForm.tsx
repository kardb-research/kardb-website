"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type OAuthProvider = "google" | "linkedin_oidc";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<OAuthProvider | null>(null);

  async function handleOAuthSignIn(provider: OAuthProvider) {
    setError("");
    setOauthLoading(provider);

    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?flow=oauth`;

      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
        },
      });

      if (oauthError) {
        setError(
          `Unable to continue with ${provider === "google" ? "Google" : "LinkedIn"}. Please try again.`
        );
        setOauthLoading(null);
      }
    } catch {
      setError("Something went wrong while starting social sign-in. Please try again.");
      setOauthLoading(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    try {
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

      if (authError || !authData.user) {
        setError(
          "Unable to sign in. Please check your credentials and try again."
        );
        return;
      }

      const { data, error: accessError } = await supabase.rpc(
        "get_trial_access"
      );

      if (
        accessError ||
        !Array.isArray(data) ||
        data.length === 0
      ) {
        await supabase.auth.signOut();
        setError(
          "We could not verify your account access. Please try again later."
        );
        return;
      }

      const access = data[0];

      if (access.is_admin === true) {
        router.replace("/admin");
        router.refresh();
        return;
      }

      if (access.has_active_subscription === true) {
        router.replace("/account/dashboard");
        router.refresh();
        return;
      }

      if (access.is_trial_active === true) {
        router.replace("/account/dashboard");
        router.refresh();
        return;
      }

      router.replace("/account/subscription");
      router.refresh();
    } catch {
      await supabase.auth.signOut();
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const showExpiredMessage =
    searchParams.get("reason") === "subscription-expired";

  const callbackError = searchParams.get("error");
  const displayError =
    error ||
    (callbackError === "access-verification"
      ? "We could not verify your KARDB account access. Please contact support."
      : callbackError === "oauth-failed"
        ? "Social sign-in could not be completed. Please try again."
        : "");

  const isBusy = loading || oauthLoading !== null;

  return (
    <section className="mx-auto max-w-md px-6 py-20">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
        <h1 className="text-3xl font-black">Welcome back</h1>

        <p className="mt-2 text-sm text-slate-400">
          Sign in to access your KARDB account.
        </p>

        {showExpiredMessage && (
          <div className="mt-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
            <h2 className="font-bold text-amber-300">
              Subscription or Trial Access Required
            </h2>

            <p className="mt-2 text-sm text-slate-300">
              Please sign in to check your KARDB access status and available
              subscription options.
            </p>
          </div>
        )}

        <div className="mt-8 space-y-3">
          <button
            type="button"
            onClick={() => handleOAuthSignIn("google")}
            disabled={isBusy}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span aria-hidden="true" className="text-base font-bold">
              G
            </span>
            {oauthLoading === "google"
              ? "Connecting to Google..."
              : "Continue with Google"}
          </button>

          <button
            type="button"
            onClick={() => handleOAuthSignIn("linkedin_oidc")}
            disabled={isBusy}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span
              aria-hidden="true"
              className="rounded-sm bg-[#0A66C2] px-1.5 py-0.5 text-xs font-bold text-white"
            >
              in
            </span>
            {oauthLoading === "linkedin_oidc"
              ? "Connecting to LinkedIn..."
              : "Continue with LinkedIn"}
          </button>
        </div>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-xs uppercase tracking-wider text-slate-500">
            Or sign in with email
          </span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block text-sm text-slate-300">
            Email
            <input
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isBusy}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
              placeholder="you@example.com"
            />
          </label>

          <label className="block text-sm text-slate-300">
            Password
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isBusy}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-400"
              placeholder="Enter your password"
            />
          </label>

          <div className="text-right">
            <Link
              href="/account/forgot-password"
              className="text-sm text-cyan-400 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {displayError && (
            <p role="alert" className="text-sm text-red-400">
              {displayError}
            </p>
          )}

          <button
            type="submit"
            disabled={isBusy}
            className="w-full rounded-lg bg-cyan-400 px-4 py-3 font-bold text-slate-950 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          New to KARDB?{" "}
          <Link className="text-cyan-400" href="/account/register">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
