import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Research Reports | KARDB",
  description:
    "Explore KARDB's equity research reports, analytical approach and report transparency principles.",
  alternates: {
    canonical: "https://kardb.com/reports",
  },
  openGraph: {
    title: "Research Reports | KARDB",
    description:
      "Explore KARDB's equity research approach and report transparency principles.",
    url: "https://kardb.com/reports",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Research Reports | KARDB",
    description:
      "Explore KARDB's equity research approach and report transparency principles.",
  },
};

export default function ReportsPage() {
  return (
    <PageShell>
      <main>
        {/* Hero */}
        <section className="border-b border-slate-800 bg-slate-950">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">
              KARDB RESEARCH LIBRARY
            </p>

            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              Research, organised.
              <span className="block text-cyan-400">
                Information with context.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
              KARDB research reports bring together company fundamentals,
              financial performance, valuation, industry context and
              relevant market behaviour in a structured format.
            </p>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400">
              Each report should be read with its publication date,
              underlying information, assumptions, limitations, risks
              and applicable disclosures.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/methodology"
                className="inline-block rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
              >
                View Methodology
              </Link>

              <Link
                href="/pricing"
                className="inline-block rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                View Research Plans
              </Link>
            </div>
          </div>
        </section>

        {/* Research Services */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="text-xs font-bold tracking-[0.25em] text-cyan-400">
              RESEARCH SERVICES
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Structured company research.
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
              KARDB provides equity research services through subscription
              offerings and individual research assignments, subject to
              applicable client KYC, service terms, disclosures and
              client consent requirements.
            </p>

            <div className="mt-9 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
                <h3 className="text-lg font-bold text-white">
                  Subscription research
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Subscription plans include the research services and
                  deliverables described in the applicable plan, together
                  with KARDB Market Brief and Economic Intelligence.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
                <h3 className="text-lg font-bold text-white">
                  Individual research reports
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Individual research reports are available as separate
                  offerings, subject to the scope, applicable fees,
                  service terms and required client onboarding.
                </p>
              </article>
            </div>

            <div className="mt-8 rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-7 md:p-9">
              <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                REGISTRATION &amp; CLIENT ONBOARDING
              </p>

              <h3 className="mt-4 text-2xl font-bold text-white">
                Independent SEBI-registered research practice.
              </h3>

              <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
                KARDB Equity Research is registered with the Securities and
                Exchange Board of India (SEBI) as a Research Analyst
                (SEBI Registration No. INH000033293) and enlisted with
                BSE Limited (BSE Enlistment No. 7839). Both registration
                and enlistment are effective from 17 December 2026.
              </p>

              <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
                Research services are provided after completion of
                applicable onboarding requirements, including client KYC,
                service documentation, disclosures and consent.
              </p>

              <div className="mt-6 flex flex-wrap gap-5">
                <Link
                  href="/pricing"
                  className="inline-block text-sm font-bold text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
                >
                  View research plans and pricing
                </Link>

                <Link
                  href="/regulatory/sebi-registration"
                  className="inline-block text-sm font-bold text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
                >
                  View registration details
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Report Transparency */}
        <section className="border-t border-slate-800 bg-slate-900/50">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="text-xs font-bold tracking-[0.25em] text-cyan-400">
              REPORT TRANSPARENCY
            </p>

            <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
              Understanding a report beyond its conclusion.
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
              A research report should be understood in the context of
              the information and assumptions supporting its analysis.
              Relevant dates, limitations, risks and disclosures matter
              when interpreting research findings.
            </p>

            <div className="mt-9 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-800 bg-slate-950/70 p-7">
                <h3 className="text-lg font-bold text-white">
                  Research information
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  The relevant company information, financial periods,
                  data references and research dates help establish
                  the context of an analysis.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-800 bg-slate-950/70 p-7">
                <h3 className="text-lg font-bold text-white">
                  Assumptions and limitations
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Estimates, assumptions, uncertainties and potential
                  risks should be considered alongside analytical
                  conclusions.
                </p>
              </article>
            </div>

            <Link
              href="/regulatory/disclaimers"
              className="mt-8 inline-block text-sm font-bold text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
            >
              Read research disclaimers
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
