
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about KARDB research services, pricing, client onboarding, research methodology, investment risks, AI transparency and regulatory information.",
  alternates: {
    canonical: "https://kardb.com/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | KARDB",
    description:
      "Understand KARDB research services, available plans, client onboarding, sample material and regulatory information.",
    url: "https://kardb.com/faq",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Frequently Asked Questions | KARDB",
    description:
      "Answers about KARDB research services, pricing, onboarding and regulatory information.",
  },
};

const faqSections = [
  {
    title: "About KARDB",
    description: "Learn about KARDB, its research services and regulatory status.",
    items: [
      {
        question: "What is KARDB?",
        answer:
          "KARDB Equity Research is an independent equity research practice focused on structured analysis of listed companies. Its research approach covers business fundamentals, financial statements, financial ratios, peer and industry analysis, valuation, technical analysis and investment risks."
      },
      {
        question: "What is the current status of KARDB?",
        answer:
          "KARDB Equity Research is an active, independent equity research practice providing research services to retail and HNI investors. KARDB is registered with SEBI as a Research Analyst (SEBI Registration No. INH000033293) and enlisted with BSE Limited (BSE Enlistment No. 7839). Both are effective from 17 December 2026. Available research plans and fees are listed on the Pricing page."
      },
      {
        question: "Is KARDB registered with SEBI?",
        answer:
          "Yes. KARDB Equity Research is registered with SEBI as a Research Analyst (SEBI Registration No. INH000033293) and enlisted with BSE Limited (BSE Enlistment No. 7839), effective from 17 December 2026. Registration does not imply SEBI endorsement or guarantee investment performance.",
      },
      {
        question: "Who is KARDB designed for?",
        answer:
          "KARDB serves retail and high-net-worth investors seeking structured information and independent research on listed companies, financial performance, valuation, industry conditions and market behaviour."
      },
    ],
  },
  {
    title: "Research and Sample Material",
    description: "Learn about KARDB research coverage, methodology and sample material.",
    items: [
      {
        question: "What does KARDB research aim to cover?",
        answer:
          "KARDB's research framework covers business analysis, revenue and profitability, balance sheet and cash flow assessment, working capital, financial ratios, peer comparison, industry analysis, valuation, technical analysis and risk assessment. The relevance of each area depends on the company and research objective."
      },
      {
        question: "What is sample research material?",
        answer:
          "Sample research material is illustrative content intended to demonstrate KARDB's research format, analytical approach and presentation style. It is not a live research recommendation or a promise of future performance. Any actual research recommendation will be clearly identified and accompanied by applicable disclosures.",
      },
      {
        question: "Does sample material constitute investment advice?",
        answer:
          "No. Illustrative sample material is provided for educational and demonstration purposes. It is not a personalised recommendation or a substitute for independent investment research and decision-making.",
      },
      {
        question: "What is the difference between a sample report and a research report service?",
        answer:
          "A sample report demonstrates the research format and analytical approach. A published research report is an actual research communication prepared in accordance with applicable SEBI Research Analyst regulations, including relevant disclosures, terms and risk information. Sample material should not be treated as a live recommendation unless expressly identified as one."
      },
      {
        question: "Does KARDB use technical analysis?",
        answer:
          "KARDB's research methodology includes technical analysis, which may examine price trends, market structure, support and resistance, moving averages, momentum, volume, breakouts, pullbacks and other price-action concepts. Technical indicators and chart patterns cannot guarantee future price movements."
      },
    ],
  },
  {
    title: "Accounts and Subscriptions",
    description: "Information about research plans, client accounts, KYC and onboarding.",
    items: [
      {
        question: "Are paid KARDB subscriptions currently available?",
        answer:
          "Yes. KARDB offers paid research plans listed on the Pricing page. Clients can contact KARDB to select a plan and begin onboarding. Client KYC, applicable service terms, disclosures and consent formalities must be completed before research services commence. Online checkout and automatic subscription activation are not currently enabled on this website; onboarding and payment are handled through the applicable client process.",
      },
      {
        question: "Does creating an account mean I have purchased a subscription?",
        answer:
          "No. Creating an account and obtaining access to any research subscription are separate matters. An account does not automatically create a paid subscription or provide entitlement to paid research material.",
      },
      {
        question: "What research plans does KARDB offer?",
        answer:
          "KARDB publishes its available research plans and applicable fees on the Pricing page. The scope, duration, deliverables and terms of each plan should be reviewed before onboarding.",
      },
      {
        question: "Can I purchase an individual research report?",
        answer:
          "Individual company research is available as a separate offering where listed on the Pricing page. Contact KARDB to discuss the research scope, applicable fee and onboarding requirements.",
      },
      {
        question: "What is the client onboarding process?",
        answer:
          "Interested clients can contact KARDB to discuss the relevant research plan. Client KYC is completed through the applicable KFintech KRA process. Onboarding also includes the Research Services Agreement, fee terms, disclosures and required client consent. Research services commence after the applicable onboarding formalities are completed.",
      },
      {
        question: "Where can I view sample material?",
        answer:
          "Visit the Reports section to explore the sample research material made available on the platform. Access may be subject to the website's account and content-access controls.",
      },
    ],
  },
  {
    title: "Investment Risks and Research Limitations",
    description: "Important information about interpreting research and market information.",
    items: [
      {
        question: "Does KARDB guarantee investment returns?",
        answer:
          "No. No research method, financial model, technical indicator or market assessment can guarantee investment returns. Securities market investments are subject to market risks, including possible loss of capital.",
      },
      {
        question: "Does SEBI registration guarantee research performance?",
        answer:
          "No. Registration with a regulator is not a guarantee of investment performance, research accuracy, returns or protection against market losses.",
      },
      {
        question: "Can KARDB execute trades on behalf of users?",
        answer:
          "KARDB provides equity research and related analytical information. It does not provide brokerage, trade execution or portfolio management services through this website. Investors remain responsible for their own investment and trading decisions."
      },
      {
        question: "Are financial estimates and valuations certain?",
        answer:
          "No. Valuation models and financial estimates depend on assumptions such as future performance, discount rates, growth expectations and comparable-company selection. Changes in assumptions can materially affect estimated values.",
      },
      {
        question: "Can users rely entirely on historical data?",
        answer:
          "Historical information can help explain past performance and market behaviour, but it may not predict future outcomes. Data availability, reporting periods, estimates and source limitations should be considered when interpreting analysis.",
      },
    ],
  },
  {
    title: "Technology and AI",
    description: "Understanding the role and limitations of technology-assisted workflows.",
    items: [
      {
        question: "Does KARDB use artificial intelligence?",
        answer:
          "KARDB may use AI-assisted tools in parts of its research and technology workflows. AI-generated or AI-assisted outputs can contain errors, omissions or misleading interpretations. Relevant research information, calculations, assumptions and conclusions are subject to appropriate human review and verification; AI assistance does not replace the Research Analyst's responsibility.",
      },
      {
        question: "Does AI replace human research and verification?",
        answer:
          "AI outputs should not automatically be treated as verified facts or final research conclusions. Information, calculations, assumptions and interpretations require appropriate review and validation. AI assistance does not remove responsibility for the quality and integrity of research.",
      },
      {
        question: "Are AI-generated outputs always accurate?",
        answer:
          "No. AI systems can produce inaccurate, incomplete or outdated information. Users should consider source material, reporting dates, assumptions and limitations before relying on any information.",
      },
    ],
  },
  {
    title: "Regulatory and Grievance Information",
    description: "Finding information about regulatory status and complaint channels.",
    items: [
      {
        question: "Where can I find KARDB's regulatory information?",
        answer:
          "The Regulatory section contains KARDB's SEBI Research Analyst registration details, BSE enlistment information, investor disclosures, policies, fee-related information and grievance procedures.",
      },
      {
        question: "What is SEBI SCORES?",
        answer:
          "SCORES is SEBI's online platform for securities-market investor grievance redressal. Its availability and applicability depend on the nature of the complaint and the relevant entity and regulatory framework.",
      },
      {
        question: "How can I raise a complaint about KARDB?",
        answer:
          "Clients may raise service-related complaints through the grievance contact details and procedure published in the Regulatory and Grievance sections of this website. Complaints should include the client name, relevant service or report details, a clear description of the issue and supporting information. KARDB will handle grievances in accordance with the applicable regulatory requirements and its published grievance procedure.",
      },
      {
        question: "What is the Online Dispute Resolution (ODR) mechanism?",
        answer:
          "The securities-market ODR framework provides an online mechanism for eligible disputes involving entities and participants covered by the applicable framework. Its applicability depends on the parties, nature of the dispute and relevant regulatory requirements.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
            HELP CENTRE
          </p>

          <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
            Frequently Asked Questions
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-400">
             Clear answers about KARDB, its research services, available plans,
            client onboarding, investment risks and regulatory information.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {faqSections.map((section, index) => (
            <section key={section.title}>
              <div className="mb-5">
                <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  SECTION {String(index + 1).padStart(2, "0")}
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  {section.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {section.description}
                </p>
              </div>

              <div className="space-y-3">
                {section.items.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-700"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold text-white marker:content-none">
                      <span>{faq.question}</span>

                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xl font-normal text-cyan-400 transition-transform duration-200 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>

                    <p className="mt-4 border-t border-slate-800 pt-4 text-sm leading-7 text-slate-400">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-slate-800 bg-slate-900/40 p-7">
          <p className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            NEED MORE INFORMATION?
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            Explore KARDB further.
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-400">
             Explore KARDB research services, review sample material,
            understand the onboarding process and read regulatory disclosures.
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-sm font-bold">
            <Link
              href="/methodology"
              className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
            >
              Research Methodology
            </Link>

            <Link
              href="/reports"
              className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
            >
              Sample Research
            </Link>

            <Link
              href="/regulatory"
              className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
            >
              Regulatory Information
            </Link>
          </div>
        </div>

        <p className="mt-8 text-xs leading-6 text-slate-500">KARDB Equity Research is registered with the Securities and Exchange Board of India (SEBI) as a Research Analyst (SEBI Registration No. INH000033293) and enlisted with BSE Limited (BSE Enlistment No. 7839). Both registration and enlistment are effective from 17 December 2026.</p>
      </section>
    </PageShell>
  );
}
