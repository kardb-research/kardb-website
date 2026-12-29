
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

        <h1 className="text-3xl font-black">
          Welcome back
        </h1>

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

        {/* Google and LinkedIn Login */}

        <div className="mt-8 space-y-4">

          {/* Google Button */}

          <button
            type="button"
            onClick={() => handleOAuthSignIn("google")}
            disabled={isBusy}
            className="flex h-[76px] w-full items-center justify-center gap-4 rounded-xl border border-slate-700 bg-slate-950 px-4 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              aria-hidden="true"
              style={{
                width: "24px",
                height: "24px",
                minWidth: "24px",
                flexShrink: 0,
                display: "block",
              }}
            >
              <path
                style={{ fill: "#FFC107" }}
                d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.223 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20c0-1.341-.138-2.65-.389-3.917z"
              />

              <path
                style={{ fill: "#FF3D00" }}
                d="m6.306 14.691 6.571 4.819C14.655 15.108 19.005 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
              />

              <path
                style={{ fill: "#4CAF50" }}
                d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.166 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
              />

              <path
                style={{ fill: "#1976D2" }}
                d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.084 5.57l.003-.002 6.19 5.238C36.971 39.036 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
              />
            </svg>

            <span className="whitespace-nowrap text-[22px] font-medium">
              {oauthLoading === "google"
                ? "Connecting to Google..."
                : "Continue with Google"}
            </span>
          </button>

          {/* LinkedIn Button */}

          <button
            type="button"
            onClick={() => handleOAuthSignIn("linkedin_oidc")}
            disabled={isBusy}
            className="flex h-[76px] w-full items-center justify-center gap-4 rounded-xl border border-slate-700 bg-slate-950 px-4 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              style={{
                width: "34px",
                height: "32px",
                minWidth: "34px",
                flexShrink: 0,
                display: "block",
              }}
            >
              <path
                fill="#0A66C2"
                d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 18H5V9h3v9ZM6.5 7.73a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18h-3v-4.37c0-1.04-.02-2.38-1.45-2.38-1.45 0-1.67 1.13-1.67 2.3V18h-3V9h2.88v1.23h.04c.4-.71 1.38-1.45 2.84-1.45 3.04 0 3.61 2 3.61 4.6V18Z"
              />
            </svg>

            <span className="whitespace-nowrap text-[22px] font-medium">
              {oauthLoading === "linkedin_oidc"
                ? "Connecting to LinkedIn..."
                : "Continue with LinkedIn"}
            </span>
          </button>

        </div>

        {/* Email Login Divider */}

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-800" />

          <span className="text-xs uppercase tracking-wider text-slate-500">
            Or sign in with email
          </span>

          <div className="h-px flex-1 bg-slate-800" />
        </div>

        {/* Email and Password Login */}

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
