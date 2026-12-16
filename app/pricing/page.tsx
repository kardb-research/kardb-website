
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
      "Explore KARDB's proposed research access options.",
  },
};

const subscriptionPlans = [
  {
    name: "Quarterly",
    duration: "3 Months",
    description:
      "Research access for a three-month subscription period.",
  },
  {
    name: "Half-Yearly",
    duration: "6 Months",
    description:
      "Extended research access for a six-month period.",
    featured: true,
  },
  {
    name: "Yearly",
    duration: "12 Months",
    description:
      "Long-term research access for a twelve-month period.",
  },
];

const researchPoints = [
  "Business Analysis",
  "Industry & Sector Analysis",
  "Revenue Analysis",
  "Profitability Analysis",
  "Balance Sheet Analysis",
  "Risk Assessment",
  "Cash Flow Analysis",
  "Cost Structure Analysis",
  "Working Capital Analysis",
  "Management Analysis",
  "Competition Analysis",
  "Valuation Analysis",
  "Earnings Forecast",
  "Growth Catalysts",
];

const researchPlans = [
  {
    name: "Basic Research",
    points: 6,
    description:
      "Essential company research covering business fundamentals, industry positioning, financial performance and risk assessment.",
    scope: "Research Points 1–6",
  },
  {
    name: "Detailed Research",
    points: 10,
    description:
      "Expanded research covering financial performance, cash flows, cost structure, working capital, management and risk assessment.",
    scope: "Research Points 1–10",
    featured: true,
  },
  {
    name: "In-Depth Research",
    points: 14,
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
            Explore KARDB's proposed research access options.
            Choose a subscription for broader platform access
            or purchase an individual company research report
            independently.
          </p>
        </header>

        {/* OFFERING 01: SUBSCRIPTION */}
        <section
          aria-labelledby="subscription-heading"
          className="mt-20"
        >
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

            <p className="mt-4 leading-7 text-slate-300">
              A consolidated research environment combining
              company-level equity research with supplementary
              market intelligence and analytical resources.
            </p>
          </div>

          {/* SUBSCRIPTION PLANS */}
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
                  <p className="text-xs font-bold tracking-widest text-cyan-300">
                    EXTENDED ACCESS
                  </p>
                )}

                <h3 className="mt-3 text-xl font-bold text-white">
                  {plan.name}
                </h3>

                <p className="mt-1 text-sm text-slate-300">
                  {plan.duration}
                </p>

                <p className="mt-6 text-2xl font-black text-cyan-300">
                  Coming Soon
                </p>

                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">
                  {plan.description}
                </p>

                <div className="my-6 border-t border-slate-700" />

                <h4 className="text-sm font-bold text-white">
                  Proposed Access Includes
                </h4>

                <ul className="mt-4 flex-1 space-y-3 text-sm leading-6 text-slate-300">
                  <li>Equity research reports</li>
                  <li>Fundamental and financial analysis</li>
                  <li>Industry and sector research</li>
                  <li>Peer comparison and ratio analysis</li>
                  <li>Technical research resources</li>
                  <li>Market Brief and Economic Intelligence</li>
                  <li>Platform dashboards and supplementary data</li>
                </ul>

                <div className="mt-7 rounded-lg border border-slate-700 px-4 py-3 text-center text-sm font-semibold text-slate-300">
                  Subscription Launch — Coming Soon
                </div>
              </article>
            ))}
          </div>

          {/* SAME RESEARCH QUALITY */}
          <section className="mt-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-7">
            <h3 className="text-xl font-bold text-white">
              Same Research Quality. Same Content. Flexible Duration.
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              The quality, analytical standards and content
              of KARDB research reports remain consistent
              across all three subscription plans. The
              difference lies in the subscription duration
              and overall pricing. Longer-duration
              subscriptions are designed to offer
              comparatively greater value.
            </p>
          </section>

          {/* SUBSCRIBER ACCOUNT AND REPORT DELIVERY */}
          <section
            aria-labelledby="delivery-heading"
            className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-7"
          >
            <h3
              id="delivery-heading"
              className="text-2xl font-bold text-white"
            >
              Subscriber Account & Report Delivery
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              Subscribers will register on the KARDB platform
              using their email address and mobile number.
              Each subscriber will have access to an
              individual login account.
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              <li>
                All research reports covered under the
                subscriber's entitlement will be published
                within their KARDB login account.
              </li>

              <li>
                Email notifications will be sent when
                new research reports are published.
              </li>

              <li>
                Subscribers can access their available
                research reports through their account.
              </li>
            </ul>
          </section>

          {/* RESEARCH INTERACTIONS */}
          <section
            aria-labelledby="interaction-heading"
            className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-7 md:p-9"
          >
            <p className="text-xs font-bold tracking-widest text-cyan-300">
              INCLUDED RESEARCH INTERACTIONS
            </p>

            <h3
              id="interaction-heading"
              className="mt-3 text-2xl font-bold text-white"
            >
              Regular Research Discussions
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              All three subscription durations are proposed
              to include the same scheduled research
              interaction benefits.
            </p>

            <div className="mt-7 grid gap-5 md:grid-cols-2">

              <div className="rounded-xl border border-slate-700 p-6">
                <p className="text-sm font-semibold text-cyan-300">
                  WEEKLY INTERACTIONS
                </p>

                <p className="mt-3 text-4xl font-black text-white">
                  2
                </p>

                <h4 className="mt-2 font-bold text-white">
                  Short Research Calls
                </h4>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Two short research calls every week.
                  The weekly schedule will be communicated
                  on the first day of each week.
                </p>
              </div>

              <div className="rounded-xl border border-slate-700 p-6">
                <p className="text-sm font-semibold text-cyan-300">
                  MONTHLY INTERACTION
                </p>

                <p className="mt-3 text-4xl font-black text-white">
                  1
                </p>

                <h4 className="mt-2 font-bold text-white">
                  Long Research Call
                </h4>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  One extended research discussion every
                  month covering relevant research
                  developments and analytical themes.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-slate-800/70 p-5">
              <h4 className="text-lg font-bold text-white">
                Monthly Interaction Structure
              </h4>

              <p className="mt-2 text-sm leading-7 text-slate-300">
                8 short research calls in a standard
                four-week cycle, along with 1 long
                research call every month.
              </p>
            </div>

            <p className="mt-5 text-xs leading-6 text-slate-400">
              Research calls will be subject to the
              published schedule, service terms and
              applicable regulatory requirements.
              Call duration, format and scope will be
              communicated before subscription activation.
            </p>
          </section>
        </section>

        {/* SPACING BETWEEN OFFERINGS */}
        <div
          aria-hidden="true"
          style={{
            display: "block",
            height: "160px",
            width: "100%",
          }}
        />

        {/* OFFERING 02: INDIVIDUAL REPORTS */}
        <section
          aria-labelledby="individual-heading"
          className="mt-0"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest text-cyan-300">
              OFFERING 02
            </p>

            <h2
              id="individual-heading"
              className="mt-3 text-3xl font-bold text-white md:text-4xl"
            >
              Individual Company Research Report
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Choose the level of research depth according
              to your information requirements. Individual
              company research reports can be purchased
              independently without a platform subscription.
            </p>
          </div>

          {/* INDIVIDUAL REPORT PLANS */}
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
                  <p className="text-xs font-bold tracking-widest text-cyan-300">
                    EXPANDED COVERAGE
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

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">
                  {plan.description}
                </p>

                <p className="mt-5 text-xs font-semibold text-slate-400">
                  {plan.scope}
                </p>

                <p className="mt-6 text-2xl font-bold text-cyan-300">
                  Coming Soon
                </p>

                <div className="mt-5 rounded-lg border border-slate-700 px-4 py-3 text-center text-sm font-semibold text-slate-300">
                  Report Availability — Coming Soon
                </div>
              </article>
            ))}
          </div>

          {/* INDIVIDUAL REPORT DELIVERY */}
          <section
            aria-labelledby="individual-delivery-heading"
            className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-7"
          >
            <h3
              id="individual-delivery-heading"
              className="text-xl font-bold text-white"
            >
              Individual Report Delivery
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              Individual company research reports will be
              shared directly with the client's registered
              email address once the requested report is
              ready for delivery. A KARDB platform
              subscription will not be required.
            </p>
          </section>

          {/* MULTIPLE REPORT DISCOUNT */}
          <section
            aria-labelledby="discount-heading"
            className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-7 md:p-9"
          >
            <p className="text-xs font-bold tracking-widest text-emerald-300">
              MULTIPLE REPORT BENEFIT
            </p>

            <h3
              id="discount-heading"
              className="mt-3 text-2xl font-bold text-white"
            >
              Research More. Save More.
            </h3>

            <p className="mt-5 text-4xl font-black text-emerald-300">
              15% OFF
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-300">
              Clients purchasing multiple individual
              company research reports will receive
              a 15% discount on every subsequent
              eligible report after their first
              report purchase.
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              <li>
                First individual report: Standard
                applicable price.
              </li>

              <li>
                Second report onwards: 15% discount
                on each subsequent eligible report.
              </li>

              <li>
                Applicable exclusively to individual
                company research reports.
              </li>

              <li>
                This benefit does not apply to
                subscription plans.
              </li>
            </ul>

            <p className="mt-5 text-xs leading-6 text-slate-400">
              Discount eligibility and applicable terms
              will be published before the launch of
              individual report services.
            </p>
          </section>

          {/* 14-POINT RESEARCH FRAMEWORK */}
          <section
            aria-labelledby="framework-heading"
            className="mt-10 rounded-2xl border border-slate-700 bg-slate-900/50 p-6 md:p-8"
          >
            <h3
              id="framework-heading"
              className="text-xl font-bold text-white"
            >
              KARDB 14-Point Research Framework
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              Each research level follows a cumulative
              analytical framework. Basic Research covers
              six points, Detailed Research covers ten
              points, and In-Depth Research covers all
              fourteen points.
            </p>

            <details className="mt-6 group">
              <summary className="cursor-pointer rounded-lg border border-slate-700 px-5 py-4 text-sm font-semibold text-cyan-300 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                View complete research framework
              </summary>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Comparison of KARDB research components
                    across Basic, Detailed and In-Depth reports.
                  </caption>

                  <thead>
                    <tr className="border-b border-slate-700">
                      <th
                        scope="col"
                        className="px-3 py-4 text-slate-300"
                      >
                        Research Component
                      </th>

                      <th
                        scope="col"
                        className="px-3 py-4 text-center text-slate-300"
                      >
                        Basic
                      </th>

                      <th
                        scope="col"
                        className="px-3 py-4 text-center text-slate-300"
                      >
                        Detailed
                      </th>

                      <th
                        scope="col"
                        className="px-3 py-4 text-center text-slate-300"
                      >
                        In-Depth
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {researchPoints.map((point, index) => {
                      const number = index + 1;
                      const basic = number <= 6;
                      const detailed = number <= 10;

                      return (
                        <tr
                          key={point}
                          className="border-b border-slate-800"
                        >
                          <th
                            scope="row"
                            className="px-3 py-3 font-medium text-slate-200"
                          >
                            {number}. {point}
                          </th>

                          {[basic, detailed, true].map(
                            (included, i) => (
                              <td
                                key={i}
                                className="px-3 py-3 text-center"
                              >
                                {included ? (
                                  <span className="font-semibold text-cyan-300">
                                    Included
                                  </span>
                                ) : (
                                  <span className="text-slate-500">
                                    Not Included
                                  </span>
                                )}
                              </td>
                            )
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          <p className="mx-auto mt-6 max-w-4xl text-center text-sm leading-6 text-slate-400">
            Final report fees, coverage specifications,
            deliverables and applicable terms will be
            communicated before individual reports
            become available.
          </p>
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
            Before any paid service is launched, KARDB
            will publish applicable fees, research scope,
            access entitlements, subscription duration,
            payment terms, cancellation and refund
            policies, and relevant regulatory disclosures.
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            Subscription access and individual research
            reports are separate offerings. Purchasing
            an individual report will not require
            a platform subscription.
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
            Registration Formalities in Progress
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-200">
            KARDB's Research Analyst registration
            application has been approved by SEBI.
            Issuance of the Certificate of Registration
            and completion of the remaining applicable
            formalities are pending.
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-200">
            Paid research services, subscriptions and
            individual report orders will be made
            available only after the required
            registration and operational formalities
            have been completed.
          </p>

          <Link
            href="/regulatory"
            className="mt-5 inline-flex rounded-sm text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            View Regulatory Information
          </Link>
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
