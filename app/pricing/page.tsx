
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Pricing & Research Access | KARDB",
  description:
    "Explore KARDB research subscriptions and individual company research reports.",
  alternates: {
    canonical: "https://kardb.com/pricing",
  },
  openGraph: {
    title: "Pricing & Research Access | KARDB",
    description:
      "Explore KARDB's research subscription plans and company research reports.",
    url: "https://kardb.com/pricing",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Pricing & Research Access | KARDB",
    description:
      "Explore KARDB research subscription plans and individual company research reports.",
  },
};

const subscriptionPlans = [
  {
    name: "Quarterly",
    duration: "3 Months",
    price: "₹19,999",
    description:
      "Research access for a three-month subscription period.",
  },
  {
    name: "Half-Yearly",
    duration: "6 Months",
    price: "₹29,999",
    description:
      "Extended research access for a six-month period.",
    featured: true,
  },
  {
    name: "Yearly",
    duration: "12 Months",
    price: "₹49,999",
    description:
      "Long-term research access for a twelve-month period.",
  },
];

const researchPlans = [
  {
    name: "Basic Research",
    points: 6,
    price: "₹999",
    description:
      "Essential company research covering business fundamentals, industry positioning, financial performance and risk assessment.",
    scope: "Research Points 1–6",
  },
  {
    name: "Detailed Research",
    points: 10,
    price: "₹1,999",
    description:
      "Expanded research covering financial performance, cash flows, cost structure, working capital, management and risk assessment.",
    scope: "Research Points 1–10",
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

export default function PricingPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        {/* HERO SECTION */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-widest text-cyan-300">
            PRICING & ACCESS
          </p>

          <h1 className="mt-4 text-4xl font-black leading-tight text-white md:text-6xl">
            Research with clarity.
            <span className="block text-cyan-300">
              Access with transparency.
            </span>
          </h1>

          <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
            Choose a KARDB research subscription or commission an
            individual company research report. Review the available
            plans, scope and fees before starting client onboarding.
          </p>
        </header>

        {/* OFFERING 01: SUBSCRIPTION */}
        <section aria-labelledby="subscription-heading" className="mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest text-cyan-300">OFFERING 01</p>
            <h2 id="subscription-heading" className="mt-3 text-3xl font-bold text-white md:text-4xl">
              KARDB Research Subscription
            </h2>
            <p className="mt-3 text-slate-300">
              Research access, market intelligence and platform resources.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {subscriptionPlans.map((plan) => (
              <article
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-7 ${
                  plan.featured
                    ? "border-cyan-400 bg-cyan-400/10"
                    : "border-slate-700 bg-slate-900/60"
                }`}
              >
                {plan.featured && (
                  <p className="text-xs font-bold tracking-widest text-cyan-300">POPULAR</p>
                )}
                <h3 className="mt-3 text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-300">{plan.duration}</p>
                <p className="mt-6 text-3xl font-black text-cyan-300">{plan.price}</p>
                <p className="mt-2 text-xs text-slate-400">For {plan.duration}</p>
                <p className="mt-3 text-sm text-slate-300">{plan.description}</p>
              </article>
            ))}
          </div>

          <section className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-6 md:p-8">
            <h3 className="text-xl font-bold text-white">Included in Every Subscription</h3>
            <ul className="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
              <li>Equity research reports</li>
              <li>Fundamental and technical research</li>
              <li>Industry and peer analysis</li>
              <li>Market Brief and Economic Intelligence</li>
            </ul>
          </section>

          <section aria-labelledby="coverage-heading" className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-6 md:p-8">
            <h3 id="coverage-heading" className="text-xl font-bold text-white">KARDB Stock Research Reports</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-700 p-5">
                <p className="text-sm font-semibold text-cyan-300">WEEKLY · 2 REPORTS</p>
                <h4 className="mt-2 font-bold text-white">Short-Term Stock Research</h4>
                <p className="mt-2 text-sm text-slate-300">Primarily technical analysis. 1 week–3 months horizon, with entry, exit and expected holding period.</p>
              </div>
              <div className="rounded-xl border border-slate-700 p-5">
                <p className="text-sm font-semibold text-cyan-300">MONTHLY · 1 REPORT</p>
                <h4 className="mt-2 font-bold text-white">Long-Term Stock Research</h4>
                <p className="mt-2 text-sm text-slate-300">Integrated fundamental and technical analysis. 2–3 years horizon, with entry, exit and expected holding period.</p>
              </div>
            </div>
          </section>
          <p className="mt-4 text-xs leading-5 text-slate-400">
            Reports include research rationale and key risks. No return or investment outcome is guaranteed. Coverage is subject to applicable regulatory requirements.
          </p>
        </section>

        {/* OFFERING 02: INDIVIDUAL REPORTS */}
        <section aria-labelledby="individual-heading" className="mt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest text-cyan-300">OFFERING 02</p>
            <h2 id="individual-heading" className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Individual Company Research Reports
            </h2>
            <p className="mt-3 text-slate-300">
              Choose a research depth. No subscription required.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {researchPlans.map((plan) => (
              <article
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-7 ${
                  plan.featured
                    ? "border-cyan-400 bg-cyan-400/10"
                    : "border-slate-700 bg-slate-900/60"
                }`}
              >
                {plan.featured && (
                  <p className="text-xs font-bold tracking-widest text-cyan-300">POPULAR</p>
                )}
                <h3 className="mt-3 text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-4 text-4xl font-black text-white">{plan.points}</p>
                <p className="text-sm font-semibold text-cyan-300">Research Points</p>
                <p className="mt-3 text-sm text-slate-300">{plan.scope}</p>
                <p className="mt-6 text-2xl font-black text-cyan-300">{plan.price}</p>
                <p className="mt-2 text-xs text-slate-400">Per individual company research report</p>
                <p className="mt-3 text-sm text-slate-300">{plan.description}</p>
              </article>
            ))}
          </div>

          <section className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-white">Multiple Report Benefit</h3>
              <p className="text-3xl font-black text-emerald-300">15% OFF</p>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              15% discount on each subsequent eligible individual report after the first. Not applicable to subscriptions.
            </p>
          </section>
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
              Explore the <Link href="/methodology" className="font-semibold text-cyan-300 underline underline-offset-4">full KARDB research methodology</Link>.
            </p>
          </details>
        </section>

        {/* TRANSPARENT PRICING AND TERMS */}
        <section
          aria-labelledby="transparency-heading"
          className="mt-16 rounded-2xl border border-slate-700 bg-slate-900/40 p-7 md:p-9"
        >
          <h2
            id="transparency-heading"
            className="text-2xl font-bold text-white"
          >
            Transparent Pricing and Service Terms
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            The fees shown above relate to the stated research
            scope and access period. Before onboarding, clients
            receive the applicable service terms, fee details,
            disclosures, payment instructions and cancellation
            or refund terms for review and consent.
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            Subscription access and individual research
            reports are separate offerings. An individual
            report does not require a platform subscription.
            Online payment and automatic subscription activation
            are not enabled on this page; onboarding is handled
            through KARDB's client process.
          </p>
        </section>

        {/* REGULATORY STATUS */}
        <section
          aria-labelledby="status-heading"
          className="mt-8 rounded-2xl border border-amber-400/40 bg-amber-400/5 p-7 md:p-9"
        >
          <p className="text-xs font-bold tracking-widest text-amber-300">
            REGULATORY AND AVAILABILITY STATUS
          </p>

          <h2
            id="status-heading"
            className="mt-3 text-2xl font-bold text-white"
          >
            SEBI Registration and BSE Enlistment Completed
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-200">
            KARDB Equity Research is registered with SEBI as a
            Research Analyst (Registration No. INH000033293), effective
            17 December 2026, and enlisted with BSE Limited
            (Enlistment No. 7839), effective 17 December 2026.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-200">
            Client engagements are initiated through the applicable
            KYC, agreement, disclosure and consent process. Research
            services commence only after the required onboarding
            steps have been completed. Please review the Regulatory
            Disclosures and client terms before proceeding.
          </p>

          <Link
            href="/regulatory"
            className="mt-5 inline-flex rounded-sm text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            View Regulatory Information
          </Link>
        </section>

        {/* CLIENT ONBOARDING */}
        <section
          aria-labelledby="onboarding-heading"
          className="mt-8 rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-7 md:p-9 text-center"
        >
          <h2 id="onboarding-heading" className="text-2xl font-bold text-white">
            Start Client Onboarding
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            To enquire about a research plan, request the applicable
            client documentation and begin onboarding, contact KARDB.
            KYC verification, service terms and client consent are
            completed before research services commence.
          </p>
          <a
            href="tel:+917290983117"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            Call KARDB · 7290983117
          </a>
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
            KARDB aims to make its digital platform
            accessible and usable by people with
            diverse abilities. Accessibility
            considerations include keyboard navigation,
            readable content, colour contrast,
            assistive technology support and
            responsive layouts.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-300">
            Accessibility testing and assessment will
            be undertaken against applicable requirements
            and standards. Users who encounter an
            accessibility barrier may contact KARDB
            through the available contact channels.
          </p>
        </section>

        {/* METHODOLOGY */}
        <footer className="mt-14 text-center">
          <p className="text-sm text-slate-300">
            Interested in understanding KARDB's
            research approach?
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
