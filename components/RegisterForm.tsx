
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type OAuthProvider = "google" | "linkedin_oidc";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<OAuthProvider | null>(null);

  async function handleOAuthSignIn(provider: OAuthProvider) {
    setError("");
    setMessage("");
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
        setError(oauthError.message);
        setOauthLoading(null);
      }
    } catch {
      setError("Unable to continue with social registration. Please try again.");
      setOauthLoading(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName) {
      setError("Please enter your name.");
      return;
    }

    if (!cleanEmail) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the Terms & Conditions to continue.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error: signUpError } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: cleanName,
            terms_accepted: true,
          },
          emailRedirectTo: `${window.location.origin}/account/login`,
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      setMessage(
        "Registration successful! Please check your email and confirm your account before logging in."
      );

      setName("");
      setEmail("");
      setPassword("");
      setAcceptedTerms(false);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const isBusy = loading || oauthLoading !== null;

  return (
    <section className="mx-auto max-w-md px-6 py-20">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">

        <h1 className="text-3xl font-black">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Create a KARDB account to access available platform features.
        </p>

        {/* Google and LinkedIn Registration */}

        <div className="mt-8 space-y-4">

          {/* Google Button */}

          <button
            type="button"
            onClick={() => handleOAuthSignIn("google")}
            disabled={isBusy}
            className="flex h-[76px] w-full items-center justify-center gap-4 rounded-xl border border-slate-700 bg-slate-950 px-4 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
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
                fill="#4285F4"
                d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4 6l6.5 5C41.3 35.6 43.6 30.5 43.6 24.5Z"
              />

              <path
                fill="#34A853"
                d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.5-5c-1.8 1.2-4.1 1.9-7 1.9-5.3 0-9.8-3.6-11.4-8.4l-6.7 5.2C9.3 39.5 16.1 44 24 44Z"
              />

              <path
                fill="#FBBC05"
                d="M12.6 27.7a12 12 0 0 1 0-7.4l-6.7-5.2a20 20 0 0 0 0 17.8l6.7-5.2Z"
              />

              <path
                fill="#EA4335"
                d="M24 12.2c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.2 29.5 4 24 4 16.1 4 9.3 8.5 5.9 15.1l6.7 5.2c1.6-4.8 6.1-8.1 11.4-8.1Z"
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

        {/* Divider */}

        <div className="my-7 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-700" />

          <span className="text-xs text-slate-500">
            Or register with email
          </span>

          <div className="h-px flex-1 bg-slate-700" />
        </div>

        {/* Email Registration Form */}

        <form onSubmit={handleSubmit} className="space-y-5">

          <label className="block text-sm text-slate-300">
            Name

            <input
              required
              type="text"
              autoComplete="name"
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3"
              placeholder="Your name"
            />
          </label>

          <label className="block text-sm text-slate-300">
            Email

            <input
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3"
              placeholder="you@example.com"
            />
          </label>

          <label className="block text-sm text-slate-300">
            Password

            <input
              required
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3"
              placeholder="Minimum 8 characters"
            />
          </label>

          <label className="flex items-start gap-3 text-sm text-slate-400">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 h-4 w-4 accent-cyan-400"
              required
            />

            <span>
              I have read and agree to KARDB's{" "}
              <Link
                href="/regulatory/terms"
                className="text-cyan-400 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms & Conditions
              </Link>
              .
            </span>
          </label>

          <p className="text-xs leading-5 text-slate-500">
            Creating an account does not provide a paid subscription or
            access to regulated Research Analyst services.
          </p>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="text-sm text-green-400">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !acceptedTerms}
            className="w-full rounded-lg bg-cyan-400 px-4 py-3 font-bold text-slate-950 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already registered?{" "}
          <Link className="text-cyan-400" href="/account/login">
            Login
          </Link>
        </p>

      </div>
    </section>
  );
}
