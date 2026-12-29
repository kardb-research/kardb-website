
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PageShell from "@/components/PageShell";
import FeedbackHub from "@/components/FeedbackHub";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/account/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) {
    redirect("/account/login?reason=verification");
  }

  const { data: accessData, error: accessError } =
    await supabase.rpc("get_trial_access");

  if (accessError || !accessData?.length) {
    redirect("/account/login?reason=verification");
  }

  const access = accessData[0];

  const isAdmin = access.is_admin === true;
  const hasActiveSubscription =
    access.has_active_subscription === true;

  // Fetch latest published sample research report.
  const { data: freeSample } = await supabase
    .from("kardb_free_samples")
    .select("id, title, description")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const name =
    profile.full_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email ||
    "KARDB User";

  // Original account registration date, not last login.
  const registrationDate = user.created_at
    ? new Date(user.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : "Not available";

  return (
    <PageShell>
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-8">

          {/* Dashboard Header */}
          <p className="text-sm font-semibold text-cyan-400">
            KARDB SUBSCRIBER PORTAL
          </p>

          <h1 className="mt-3 text-2xl font-black sm:text-3xl">
            Welcome, {name}
          </h1>

          <p className="mt-2 text-slate-400">
            Explore the KARDB Equity Research Platform.
          </p>

          {/* Sample Report and Subscription Plans */}
          {freeSample && (
            <div className="mt-8 grid grid-cols-1 gap-5 rounded-xl border border-cyan-500/30 bg-slate-950/50 p-5 md:grid-cols-3 md:items-stretch">

              {/* Sample Research Report */}
              <div className="min-w-0 md:col-span-2">
                <h2 className="text-xl font-bold text-white">
                  Sample Research Report
                </h2>

                <p className="mt-3 break-words text-sm leading-relaxed text-slate-300">
                  {freeSample.title}
                </p>

                {freeSample.description && (
                  <p className="mt-2 break-words text-sm leading-relaxed text-slate-400">
                    {freeSample.description}
                  </p>
                )}

                <a
                  href={`/api/account/free-sample?sample_id=${freeSample.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                >
                  View Sample Research Report
                </a>
              </div>

              {/* Full-Size Subscription Plans Button */}
              <div className="min-w-0 md:col-span-1">
                <Link
                  href="/account/subscription/plans"
                  className="flex min-h-40 h-full w-full items-center justify-center rounded-xl bg-cyan-400 px-5 py-8 text-center text-sm font-bold text-slate-950 shadow-lg transition hover:bg-cyan-300"
                >
                  View Subscription Plans
                </Link>
              </div>

            </div>
          )}

          {/* Dashboard Modules */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

            <DashboardCard
              title="Market Brief"
              description="Daily market updates, index movements and market breadth analysis."
              href="/account/dashboard/market-brief"
            />

            <DashboardCard
              title="Economic Intelligence"
              description="Official economic figures and period-wise trend charts."
              href="/account/dashboard/economic-intelligence"
            />

            <DashboardCard
              title="Research Reports"
              description="Company research reports available according to your subscription entitlement."
              locked={!isAdmin && !hasActiveSubscription}
              href="/account/dashboard/research"
            />

            <DashboardCard
              title="Historical Research Reports"
              description="Explore previous monthly research reports included in your subscription."
              locked={!isAdmin && !hasActiveSubscription}
              href="/account/dashboard/historical"
            />

          </div>

          {/* Feedback Section */}
          <FeedbackHub />

          {/* Account Information */}
          <div className="mt-8 rounded-xl border border-slate-700 p-5">
            <h2 className="text-lg font-bold">
              Account Information
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Email: {profile.email || user.email}
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Registration Date: {registrationDate}
            </p>
          </div>

        </div>
      </section>
    </PageShell>
  );
}

function DashboardCard({
  title,
  description,
  href,
  locked = false,
}: {
  title: string;
  description: string;
  href?: string;
  locked?: boolean;
}) {
  const cardContent = (
    <>
      <h2 className="text-lg font-bold">
        {title}
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        {description}
      </p>

      <p className="mt-4 text-xs font-semibold text-cyan-400">
        {locked
          ? "Subscriber Access Required"
          : href
            ? "Explore →"
            : "Coming soon"}
      </p>
    </>
  );

  const className =
    "block h-full rounded-xl border border-slate-700 bg-slate-950/50 p-5 transition hover:border-cyan-400";

  if (locked || !href) {
    return (
      <div className="h-full rounded-xl border border-slate-700 bg-slate-950/50 p-5">
        {cardContent}
      </div>
    );
  }

  return (
    <Link href={href} className={className}>
      {cardContent}
    </Link>
  );
}
