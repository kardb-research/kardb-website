
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Subscriber Plans | KARDB",
  description:
    "KARDB research subscription plans and individual company research reports for registered users.",
  robots: {
    index: false,
    follow: false,
  },
};

const subscriptionPlans = [
  {
    name: "Quarterly",
    duration: "3 Months",
    price: "₹19,999",
    description:
      "Access KARDB's complete research offering for a three-month subscription period, including equity research reports, fundamental and technical analysis, industry insights, Market Brief and Economic Intelligence.",
  },
  {
    name: "Half-Yearly",
    duration: "6 Months",
    price: "₹29,999",
    description:
      "Continue access to the complete KARDB research offering for six months, with the same research coverage, analytical framework and platform resources throughout the subscription period.",
    featured: true,
  },
  {
    name: "Yearly",
    duration: "12 Months",
    price: "₹49,999",
    description:
      "Maintain access to the complete KARDB research offering for twelve months, with consistent research coverage, analytical depth and platform resources throughout the subscription period.",
  },
];

const researchPlans = [
  {
    name: "Basic Research",
    points: 6,
    scope: "Research Points 1–6",
    price: "₹999",
    description:
      "Essential company research covering business fundamentals, industry positioning, financial performance and risk assessment.",
  },
  {
    name: "Detailed Research",
    points: 10,
    scope: "Research Points 1–10",
    price: "₹1,999",
    description:
      "Expanded company research covering financial performance, cash flows, cost structure, working capital, management and associated risks.",
    featured: true,
  },
  {
    name: "In-Depth Research",
    points: 14,
    price: "₹2,499",
    description:
      "Comprehensive company research covering the complete KARDB 14-point analytical framework.",
    scope: "All 14 Research Points",
  },
];


export default async function SubscriberPlansPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/account/login");
  }

  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        {/* HERO SECTION */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-widest text-cyan-300">
            PRICING &amp; ACCESS
          </p>

          <h1 className="mt-4 text-4xl font-black leading-tight text-white md:text-6xl">
            Research with clarity.
            <span className="block text-cyan-300">
              Access with transparency.
            </span>
          </h1>

          <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
            Explore KARDB's equity research subscriptions and individual
            company research reports. Choose an access period or commission
            an individual company research report based on your requirements.
          </p>

          <div className="mt-6">
            <Link
              href="/account/dashboard"
              className="inline-flex items-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </header>

        {/* OFFERING 01: SUBSCRIPTION */}
        <section aria-labelledby="subscription-heading" className="mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest text-cyan-300">
              OFFERING 01
            </p>

            <h2
              id="subscription-heading"
              className="mt-3 text-3xl font-bold text-white md:text-4xl"
            >
              KARDB Research Subscription
            </h2>

            <p className="mt-3 text-slate-300">
              Consistent research coverage, market intelligence and
              analytical resources throughout your subscription period.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
            {subscriptionPlans.map((plan) => (
              <article
                key={plan.name}
                className={`flex h-full flex-col rounded-2xl border p-7 ${
                  plan.featured
                    ? "border-cyan-400 bg-cyan-400/10"
                    : "border-slate-700 bg-slate-900/60"
                }`}
              >
                <h3 className="mt-3 text-xl font-bold text-white">
                  {plan.name}
                </h3>

                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {plan.duration} Research Access
                </p>

                <p className="mt-5 text-3xl font-black text-cyan-300">
                  {plan.price}
                </p>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {plan.description}
                </p>

                <a
                  href="/kyc"
                  className="mt-auto inline-flex w-full items-center justify-center rounded-lg bg-cyan-300 px-4 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                >
                  Client KYC & Onboarding Form
                </a>
              </article>
            ))}
          </div>

          {/* COMMON SUBSCRIPTION COVERAGE */}
          <section className="mt-8 rounded-2xl border border-cyan-400/30 bg-slate-900/50 p-6 md:p-8">
            <p className="text-xs font-bold tracking-widest text-cyan-300">
              IMPORTANT SUBSCRIPTION INFORMATION
            </p>

            <h3 className="mt-2 text-2xl font-bold text-white">
              Same Research. Different Subscription Tenure.
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              All three subscription plans provide identical research
              coverage, report structure, analytical depth and platform
              features. The only difference between the plans is the
              subscription access period. Research quality and coverage
              remain consistent across Quarterly, Half-Yearly and Yearly
              subscriptions.
            </p>
          </section>

          {/* SUBSCRIPTION BENEFITS */}
          <section className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-6 md:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-cyan-300">
                SUBSCRIPTION BENEFITS
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                Research Resources at Centralized Login
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Access KARDB's research reports, Market Brief, Economic Intelligence and related platform resources through one centralized subscriber login.
              </p>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div className="border-l-2 border-cyan-400 pl-4">
                <h4 className="font-bold text-white">
                  Equity Research Reports
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Company-level research covering business fundamentals,
                  financial performance, valuation and associated risks.
                </p>
              </div>

              <div className="border-l-2 border-cyan-400 pl-4">
                <h4 className="font-bold text-white">
                  Fundamental &amp; Technical Analysis
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Research perspectives integrating financial analysis,
                  valuation considerations and technical market structure.
                </p>
              </div>

              <div className="border-l-2 border-cyan-400 pl-4">
                <h4 className="font-bold text-white">
                  Industry &amp; Peer Analysis
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Industry positioning, competitive landscape and
                  comparative evaluation of relevant listed companies.
                </p>
              </div>

              <div className="border-l-2 border-cyan-400 pl-4">
                <h4 className="font-bold text-white">
                  Market Brief &amp; Economic Intelligence
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Market developments, economic indicators and relevant
                  market intelligence for broader research context.
                </p>
              </div>
            </div>
          </section>

          {/* STOCK RESEARCH REPORTS */}
          <section
            aria-labelledby="coverage-heading"
            className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-6 md:p-8"
          >
            <div>
              <p className="text-xs font-bold tracking-widest text-cyan-300">
                RESEARCH CATEGORIES
              </p>

              <h3
                id="coverage-heading"
                className="mt-2 text-2xl font-bold text-white"
              >
                KARDB Stock Research Reports
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
                KARDB research reports are structured into two categories
                based on their research horizon and analytical approach.
                Both categories are available as part of the subscription
                research offering.
              </p>
              <p className="mt-3 text-sm font-semibold text-cyan-300">KARDB issues buy recommendations only and does not issue sell recommendations.</p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-700 bg-slate-950/40 p-6">
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  SHORT-TERM RESEARCH
                </p>

                <h4 className="mt-3 text-xl font-bold text-white">
                  Short-Term Stock Research
                </h4>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Technical analysis-driven research reports primarily
                  focused on price action, market structure, momentum
                  and relevant technical levels, within the stated
                  research time horizon and subject to prevailing
                  market conditions.
                </p>

                <div className="mt-5 border-t border-slate-700 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Research Time Horizon
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    1 Month to 3 Months
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-700 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Research Frequency
                  </p>

                  <p className="mt-2 text-sm font-semibold text-white">
                    2 Reports per Week
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-950/40 p-6">
                <p className="text-xs font-bold tracking-widest text-cyan-300">
                  LONG-TERM RESEARCH
                </p>

                <h4 className="mt-3 text-xl font-bold text-white">
                  Long-Term Stock Research
                </h4>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Integrated fundamental and technical research reports
                  evaluating business fundamentals, financial performance,
                  valuation, competitive positioning, growth prospects
                  and relevant technical levels. The analysis provides
                  a broader perspective on a company's long-term outlook.
                </p>

                <div className="mt-5 border-t border-slate-700 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Research Time Horizon
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    1 Year to 3 Years
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-700 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Research Frequency
                  </p>

                  <p className="mt-2 text-sm font-semibold text-white">
                    1 Report per Month
                  </p>
                </div>
              </div>
            </div>
          </section>

          <p className="mt-5 text-xs leading-6 text-slate-400">
            Each research report presents its underlying rationale,
            assumptions, analytical observations and associated risks.
            Any projections, estimates or indicative levels are subject
            to market risks and uncertainties. No return or
            outcome is assured or guaranteed.
          </p>
        </section>

        {/* OFFERING 02: INDIVIDUAL REPORTS */}
        <section aria-labelledby="individual-heading" className="mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest text-cyan-300">
              OFFERING 02
            </p>

            <h2
              id="individual-heading"
              className="mt-3 text-3xl font-bold text-white md:text-4xl"
            >
              Individual Company Research Reports
            </h2>

            <p className="mt-3 text-slate-300">
              Commission an individual company research report.
              No subscription required.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
            {researchPlans.map((plan) => (
              <article
                key={plan.name}
                className={`flex h-full flex-col rounded-2xl border p-7 ${
                  plan.featured
                    ? "border-cyan-400 bg-cyan-400/10"
                    : "border-slate-700 bg-slate-900/60"
                }`}
              >
                {plan.featured && (
                  <p className="text-xs font-bold tracking-widest text-cyan-300">
                    
                  </p>
                )}

                <h3 className="mt-3 text-xl font-bold text-white">
                  {plan.name}
                </h3>

                <p className="mt-4 text-4xl font-black text-white">
                  {plan.points}
                </p>

                <p className="text-sm font-semibold text-cyan-300">
                  Research Points
                </p>

                <p className="mt-3 text-sm text-slate-300">
                  {plan.scope}
                </p>

                <p className="mt-5 text-3xl font-black text-cyan-300">
                  {plan.price}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {plan.description}
                </p>

                <a
                  href="/kyc"
                  className="mt-auto inline-flex w-full items-center justify-center rounded-lg bg-cyan-300 px-4 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                >
                  Client KYC & Onboarding Form
                </a>
              </article>
            ))}
          </div>

          {/* RESEARCH FRAMEWORK */}
          <details className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-6">
            <summary className="cursor-pointer text-sm font-semibold text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
              View KARDB's 14-Point Research Framework
            </summary>

            <ol className="mt-5 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
              <li>1. Business Analysis</li>
              <li>2. Industry &amp; Sector Analysis</li>
              <li>3. Revenue Analysis</li>
              <li>4. Profitability Analysis</li>
              <li>5. Balance Sheet Analysis</li>
              <li>6. Risk Assessment</li>
              <li>7. Cash Flow Analysis</li>
              <li>8. Cost Structure Analysis</li>
              <li>9. Working Capital Analysis</li>
              <li>10. Management Analysis</li>
              <li>11. Competition Analysis</li>
              <li>12. Valuation Analysis</li>
              <li>13. Earnings Forecast</li>
              <li>14. Growth Catalysts</li>
            </ol>

            <p className="mt-5 text-xs text-slate-400">
              Explore the{" "}
              <Link
                href="/methodology"
                className="font-semibold text-cyan-300 underline underline-offset-4"
              >
                full KARDB research methodology
              </Link>.
            </p>
          </details>
        </section>

        {/* CLIENT ONBOARDING */}
        <section
          id="client-onboarding"
          aria-labelledby="onboarding-heading"
          className="mt-8 rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-7 md:p-9"
        >
          <div className="text-center">
            <h2
              id="onboarding-heading"
              className="text-2xl font-bold text-white"
            >
              Start Client Onboarding
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Follow the steps below to begin your research service
              onboarding with KARDB Equity Research.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-4">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
              <p className="text-sm font-bold text-cyan-300">STEP 01</p>

              <h3 className="mt-3 font-bold text-white">
                Select Your Subscription Plan
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Choose the subscription duration or individual company
                research service that matches your requirements.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
              <p className="text-sm font-bold text-cyan-300">STEP 02</p>

              <h3 className="mt-3 font-bold text-white">
                KYC Verification
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Complete the applicable client KYC verification and provide
                the required information and documents.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
              <p className="text-sm font-bold text-cyan-300">STEP 03</p>

              <h3 className="mt-3 font-bold text-white">
                Agreement and Consent
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Review the applicable MITC, service agreement and
                disclosures, and provide the required consent.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
              <p className="text-sm font-bold text-cyan-300">STEP 04</p>

              <h3 className="mt-3 font-bold text-white">
                Payment and Onboarding
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Complete the applicable fee payment after the required
                documentation and consent process. Onboarding is completed
                after payment confirmation.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-300">
              Begin your client onboarding through the secure KYC form.
            </p>

            <div className="mt-5 flex justify-center">
              <Link
                href="/kyc"
                className="inline-flex items-center justify-center rounded-lg bg-cyan-300 px-7 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Client KYC &amp; Onboarding Form
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-slate-400">
            Research services commence only after completion of the
            applicable onboarding requirements and payment confirmation.
          </p>
        </section>

        {/* ACCESSIBILITY */}
        <section
          aria-labelledby="accessibility-heading"
          className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/40 p-7"
        >
          <h2
            id="accessibility-heading"
            className="text-xl font-bold text-white"
          >
            Digital Accessibility
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-300">
            KARDB aims to make its digital platform accessible and usable by
            people with diverse abilities. Accessibility considerations
            include keyboard navigation, readable content, colour contrast,
            assistive technology support and responsive layouts.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-300">
            Accessibility testing and assessment will be undertaken against
            applicable requirements and standards. Users who encounter an
            accessibility barrier may contact KARDB through the available
            contact channels.
          </p>
        </section>

        {/* METHODOLOGY */}
        <footer className="mt-14 text-center">
          <p className="text-sm text-slate-300">
            Interested in understanding KARDB's research approach?
          </p>

          <Link
            href="/methodology"
            className="mt-3 inline-flex rounded-sm text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            Explore Research Methodology
          </Link>
        </footer>

      </main>
    </PageShell>
  );
}
