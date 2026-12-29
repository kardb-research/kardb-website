import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const links = [
  ["Home", "/"],
  ["Research", "/research"],
  ["Reports", "/reports"],
  ["Methodology", "/methodology"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
  ["FAQ", "/faq"],
  ["Regulatory", "/regulatory"],
];

export default async function SiteHeader() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isAdmin = false;
  let hasActiveSubscription = false;
  let isTrialActive = false;
  let userName = "";

if (user) {
  const metadata = user.user_metadata || {};

  const metadataName =
  metadata.full_name?.trim() ||
  metadata.name?.trim() ||
  [metadata.given_name, metadata.family_name]
    .filter(Boolean)
    .join(" ")
    .trim();

  userName = metadataName || user.email?.split("@")[0] || "";
}	

  if (user) {
    const { data, error } = await supabase.rpc("get_header_access");

    if (!error && data?.length) {
      const access = data[0];

      isAdmin = access.role === "admin";
      hasActiveSubscription =
        access.has_active_subscription === true;
      userName = access.full_name?.trim() || userName;
    }

    const { data: trialData, error: trialError } =
      await supabase.rpc("get_trial_access");

    if (!trialError && trialData?.length) {
      isTrialActive =
        trialData[0].is_trial_active === true;
    }
  }

  const canAccessDashboard =
    !!user && (isAdmin || hasActiveSubscription || isTrialActive);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4">
        <Link
          href="/"
          aria-label="KARDB home"
          className="shrink-0 text-xl font-black tracking-tight text-white"
        >
          KARDB<span aria-hidden="true" className="text-cyan-400">.</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap text-sm text-slate-300 transition hover:text-cyan-400"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {canAccessDashboard ? (
            <>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="text-sm font-semibold text-cyan-400"
                >
                  Admin
                </Link>
              )}

              <Link
                href="/account/dashboard"
                className="text-sm text-slate-300 transition hover:text-white"
              >
                Dashboard
              </Link>

              {userName && (
                <span
                  aria-label={`Signed in as ${userName}`}
                  className="whitespace-nowrap text-sm font-semibold text-cyan-400"
                >
                  {userName}
                </span>
              )}

              <form action="/account/logout" method="POST">
                <button
                  type="submit"
                  className="rounded-lg border border-red-500/50 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                >
                  Logout
                </button>
              </form>
            </>
          ) : user ? (
            <>
              <Link
                href="/account/subscription"
                className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950"
              >
                Renew Subscription
              </Link>

              <form action="/account/logout" method="POST">
                <button
                  type="submit"
                  className="rounded-lg border border-red-500/50 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                >
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/account/login"
                className="hidden text-sm text-slate-300 transition hover:text-white sm:block"
              >
                Login
              </Link>

              <Link
                href="/account/register"
                className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="overflow-x-auto border-t border-slate-800/60 lg:hidden">
        <nav
          aria-label="Mobile primary navigation"
          className="mx-auto flex min-w-max items-center gap-5 px-6 py-3"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap text-sm text-slate-300 hover:text-cyan-400"
            >
              {label}
            </Link>
          ))}

          {canAccessDashboard && (
            <>
              <Link
                href="/account/dashboard"
                className="text-sm text-cyan-400"
              >
                Dashboard
              </Link>

              {isAdmin && (
                <Link
                  href="/admin"
                  className="text-sm font-semibold text-cyan-400"
                >
                  Admin
                </Link>
              )}
            </>
          )}

          {user && !canAccessDashboard && (
            <Link
              href="/account/subscription"
              className="text-sm text-cyan-400"
            >
              Renew Subscription
            </Link>
          )}

          {user ? (
            <form action="/account/logout" method="POST">
              <button
                type="submit"
                className="whitespace-nowrap text-sm font-semibold text-red-400"
              >
                Logout
              </button>
            </form>
          ) : (
            <>
              <Link
                href="/account/login"
                className="text-sm text-cyan-400"
              >
                Login
              </Link>

              <Link
                href="/account/register"
                className="text-sm font-semibold text-cyan-400"
              >
                Get Started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
