import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Most Important Terms & Conditions (MITC) | KARDB",
  description:
    "Important client terms for KARDB Equity Research, including research service scope, fees, risks, conflicts, payment safeguards and grievance escalation.",
  alternates: {
    canonical: "https://kardb.com/regulatory/mitc",
  },
  openGraph: {
    title: "Most Important Terms & Conditions (MITC) | KARDB",
    description:
      "Review important client terms and regulatory disclosures for KARDB Equity Research.",
    url: "https://kardb.com/regulatory/mitc",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Most Important Terms & Conditions (MITC) | KARDB",
    description:
      "Important client terms and regulatory disclosures for KARDB Equity Research.",
  },
};

const linkClass =
  "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="INVESTOR TERMS"
      title="Most Important Terms & Conditions"
      intro="These important terms summarise key conditions relevant to KARDB Equity Research services. They are to be read together with the client agreement, the full terms and conditions, fee disclosures, risk disclosures and other documents shared during onboarding. The applicable documents will be provided to the client for review and consent before research services commence."
    >
      <InfoBlock title="KARDB Equity Research — registration details">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            SEBI-registered Research Analyst
          </p>
          <p className="mt-2">SEBI Registration No.: INH000033293</p>
          <p>SEBI Certificate No.: 2527</p>
          <p>BSE Enlistment No.: 7839</p>
          <p>Registration and enlistment effective from 17 December 2026.</p>
          <p className="mt-3 text-sm text-slate-400">
            SEBI registration, BSE enlistment and NISM certification do not
            guarantee the performance of the Research Analyst or assure
            returns to a client.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="1. Research services and no trade execution">
        <p>
          These terms and the consent obtained relate to research services
          provided by KARDB Equity Research as a SEBI-registered Research
          Analyst.
        </p>
        <p className="mt-3">
          KARDB does not execute or carry out purchase or sale transactions
          on behalf of clients. Clients must not permit KARDB to execute
          trades on their behalf.
        </p>
      </InfoBlock>

      <InfoBlock title="2. Research fees and fee ceiling">
        <p>
          Fees charged for research services are subject to the applicable
          SEBI and Research Analyst Administration and Supervisory Body
          (RAASB) requirements. The published KARDB fees are available on
          the Fees and Pricing pages.
        </p>
        <div className="mt-4 rounded-xl border border-slate-700 p-4">
          <p className="font-semibold text-cyan-400">
            Applicable annual fee ceiling
          </p>
          <p className="mt-2 text-2xl font-bold">₹1,51,000 per annum</p>
          <p className="mt-2">
            Per family of an individual or HUF client for all research
            services of the Research Analyst, where the applicable fee
            provisions apply.
          </p>
          <p className="mt-3 text-sm text-slate-400">
            The fee ceiling excludes applicable statutory charges. The
            specified fee ceiling does not apply in the same manner to
            non-individual clients and accredited investors.
          </p>
        </div>
        <p className="mt-4">
          Fees paid by an eligible individual/HUF client for KARDB research
          services are considered together for the applicable family-level
          annual ceiling. Individual reports and subscription services are
          not separate fee-ceiling allowances.
        </p>
        <p className="mt-4">
          <a href="/regulatory/fees" className={linkClass}>
            View Research Fee Disclosure
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a href="/pricing" className={linkClass}>
            View KARDB Pricing
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="3. Advance fees, termination and refunds">
        <p>
          Advance fees may be collected only where permitted by the
          applicable SEBI framework and agreed to by the client. The
          applicable advance-payment period and conditions will be stated
          in the client agreement and payment communication.
        </p>
        <p className="mt-3">
          If Research Analyst services are terminated prematurely by
          either the client or the Research Analyst, the client is entitled
          to seek a proportionate refund for the unexpired service period,
          in accordance with the applicable regulatory provisions and
          agreed terms.
        </p>
        <p className="mt-3">
          No breakage fee will be charged where prohibited by the applicable
          SEBI provisions. The client agreement will describe the
          cancellation and refund process.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Payment methods and CeFCoM">
        <p>
          Fees may be paid through permitted modes such as cheque, online
          bank transfer, UPI and other permitted electronic payment modes.
          Cash payment is not allowed under the prescribed MITC.
        </p>
        <p className="mt-3">
          Clients may optionally use the Centralised Fee Collection
          Mechanism for Investment Advisers and Research Analysts (CeFCoM),
          managed by BSE Limited, the recognised RAASB.
        </p>
        <p className="mt-3">
          KARDB will provide verified payment instructions during client
          onboarding. Online checkout and automatic subscription activation
          are not enabled on the website. Clients should verify the
          beneficiary details before making payment.
        </p>
        <p className="mt-4">
          <a
            href="https://www.bseindia.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Visit BSE India
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="5. Conflicts of interest">
        <p>
          KARDB is required to comply with applicable SEBI and RAASB
          regulations, circulars and directions concerning identification,
          disclosure and mitigation of actual or potential conflicts of
          interest.
        </p>
        <p className="mt-3">
          KARDB will make relevant conflict-of-interest disclosures in
          research reports and other client communications, as applicable,
          and will inform clients of conflicts that may affect the research
          services.
        </p>
        <p className="mt-4">
          <a href="/regulatory/conflict" className={linkClass}>
            View Conflict of Interest Disclosure
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="6. No assured or guaranteed returns">
        <p>
          Assured, guaranteed or fixed-return schemes, or schemes of a
          similar prohibited nature, are not offered by KARDB.
        </p>
        <p className="mt-3">
          KARDB does not guarantee returns, profits, accuracy or
          risk-free investments from the use of its research services.
          Registration and enlistment do not assure any investment outcome.
        </p>
      </InfoBlock>

      <InfoBlock title="7. Research limitations and investment risks">
        <ul className="list-disc space-y-3 pl-5">
          <li>
            Research opinions, projections and estimates are based on
            information available and assumptions made as of the date of
            preparation or publication.
          </li>
          <li>
            Actual market conditions and company performance may differ
            from assumptions, estimates and expectations.
          </li>
          <li>
            Investments in securities are subject to market risks,
            including possible loss of capital.
          </li>
          <li>
            Past performance is not a reliable indicator of future
            performance.
          </li>
          <li>
            Clients should read the research report, assess the risks and
            use their own judgement before making an investment decision.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="8. Client agreement, disclosure, KYC and consent">
        <p>
          Before research services commence, KARDB will provide the
          applicable terms and conditions, including the standardised
          Most Important Terms and Conditions (MITC), fee information and
          relevant risk and conflict disclosures, and obtain the required
          client consent in a legally acceptable and recordable manner.
        </p>
        <p className="mt-3">
          Applicable KYC requirements must be completed for fee-paying
          clients. KRA registration of the intermediary does not replace
          the requirement to complete and verify each client's KYC.
        </p>
        <p className="mt-3">
          Research services will not commence and fees will not be charged
          before the required client consent and applicable onboarding
          requirements have been completed, subject to regulatory
          provisions and exceptions.
        </p>
      </InfoBlock>

      <InfoBlock title="9. Grievance redressal and escalation">
        <p>
          Clients should first raise any grievance directly with KARDB
          using the contact details published on the website and the
          grievance redressal process.
        </p>
        <p className="mt-3">
          If the grievance is not resolved satisfactorily, clients may
          escalate it through SEBI's SCORES platform and, where applicable,
          the Online Dispute Resolution (ODR) mechanism.
        </p>
        <p className="mt-4">
          <a href="/regulatory/grievance" className={linkClass}>
            View Grievance Redressal and Escalation Matrix
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://scores.sebi.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI SCORES
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a
            href="https://smartodr.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SMART ODR
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="10. Client contact details and account security">
        <p>
          Clients should keep their contact details, including email
          address and mobile number, updated with KARDB.
        </p>
        <div className="mt-4 rounded-xl border border-slate-700 p-4">
          <p className="font-semibold text-cyan-400">
            Never share confidential credentials
          </p>
          <p className="mt-2">
            KARDB will never ask clients to share passwords, login
            credentials or one-time passwords (OTPs) for their trading
            accounts, demat accounts or bank accounts. Clients must never
            share these credentials with anyone.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="11. Official regulatory references">
        <p>
          The standardised MITC for Research Analysts was prescribed by
          SEBI through its circular dated 17 February 2025. The SEBI Master
          Circular for Research Analysts dated 6 February 2026 consolidates
          relevant regulatory requirements and references the MITC.
        </p>
        <p className="mt-4">
          <a
            href="https://www.sebi.gov.in/legal/circulars/feb-2025/most-important-terms-and-conditions-mitc-for-research-analysts_91965.html"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI MITC Circular for Research Analysts — 17 February 2025
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://www.sebi.gov.in/sebi_data/attachdocs/feb-2026/1770375507051.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI Master Circular for Research Analysts — 6 February 2026
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          This webpage is a summary for investor information and does not
          replace the complete client agreement, standardised MITC or
          disclosures that are provided to and accepted by the client
          during onboarding. The signed or otherwise validly consented
          client documents and applicable laws, regulations, circulars
          and directions govern the relationship.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
