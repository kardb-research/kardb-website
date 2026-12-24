import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Compliance Audit Disclosure | KARDB Equity Research",
  description:
    "KARDB Equity Research's annual SEBI Research Analyst compliance audit requirements, timelines and audit-status disclosures.",
  alternates: {
    canonical: "https://kardb.com/regulatory/audit",
  },
  openGraph: {
    title: "Compliance Audit Disclosure | KARDB Equity Research",
    description:
      "Annual compliance audit framework and audit-status disclosures for KARDB Equity Research.",
    url: "https://kardb.com/regulatory/audit",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Compliance Audit Disclosure | KARDB Equity Research",
    description:
      "Annual compliance audit framework and audit-status disclosures for KARDB Equity Research.",
  },
};

const linkClass = "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="REGULATORY COMPLIANCE"
      title="Compliance Audit Disclosure"
      intro="KARDB Equity Research is subject to the annual compliance-audit requirements applicable to SEBI-registered Research Analysts. This page explains the audit framework and gives the current status for the relevant financial year. An audit will be described as completed only after the audit has actually been conducted and the report has been issued."
    >
      <InfoBlock title="Registration and current audit status">
        <p>
          KARDB Equity Research is registered with the Securities and Exchange
          Board of India (SEBI) as a Research Analyst (Registration No.
          INH000033293) and enlisted with BSE Limited (Enlistment No. 7839).
          Both are effective from 17 December 2026.
        </p>
        <div className="mt-4 rounded-xl border border-slate-700 p-4">
          <p className="font-semibold text-cyan-400">Financial year 2026–27</p>
          <p className="mt-2 text-xl font-bold">Audit period in progress</p>
          <p className="mt-2">
            The financial year ends on 31 March 2027. The annual compliance
            audit is to be completed within six months after the financial
            year-end. The audit report and any applicable adverse findings
            will be updated here after the audit process and reporting.
          </p>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          No completed audit, audit opinion, certificate or nil-adverse-finding
          status is being represented for FY 2026–27 on this page.
        </p>
      </InfoBlock>

      <InfoBlock title="1. Annual compliance audit requirement">
        <p>
          Regulation 25(3) of the SEBI (Research Analysts) Regulations, 2014
          requires a Research Analyst or Research Entity to conduct an annual
          audit in respect of compliance with the Research Analyst Regulations.
        </p>
        <p className="mt-3">
          The audit report must specify the provisions of the Regulations,
          circulars and guidelines against which compliance has been examined
          and reported. The audit is not merely a general financial-statement
          audit; it addresses the applicable Research Analyst regulatory
          requirements.
        </p>
      </InfoBlock>

      <InfoBlock title="2. Audit professional">
        <p>
          The annual compliance audit must be conducted by a professional
          eligible under the applicable SEBI Research Analyst Regulations,
          Master Circular and subsequent clarifications. SEBI's framework
          identifies members of the Institute of Chartered Accountants of
          India (ICAI) and the Institute of Company Secretaries of India
          (ICSI), with SEBI's subsequent clarification addressing eligibility
          of members of the Institute of Cost Accountants of India (ICMAI).
        </p>
        <p className="mt-3">
          The eligibility, independence and engagement requirements of the
          professional should be confirmed when the audit is appointed.
        </p>
      </InfoBlock>

      <InfoBlock title="3. Annual audit and reporting timelines">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 p-4">
            <p className="text-sm font-semibold text-cyan-400">Audit completion</p>
            <p className="mt-2 text-xl font-bold">Within 6 months</p>
            <p className="mt-2 text-sm text-slate-400">
              From the end of the relevant financial year.
            </p>
          </div>
          <div className="rounded-xl border border-slate-700 p-4">
            <p className="text-sm font-semibold text-cyan-400">Report submission</p>
            <p className="mt-2 text-xl font-bold">Within 1 month</p>
            <p className="mt-2 text-sm text-slate-400">
              From the date of the audit report, subject to the applicable
              outer deadline.
            </p>
          </div>
        </div>
        <p className="mt-4">
          For KARDB's FY 2026–27, which ends on 31 March 2027, the six-month
          audit-completion period runs to 30 September 2027. The audit report
          is to be submitted to RAASB/SEBI within one month from its date and
          no later than 31 October 2027, as prescribed by the Master Circular.
        </p>
        <p className="mt-3">
          Adverse findings, if any, together with the action taken and the
          approval required under the applicable framework, are subject to
          the same one-month submission requirement and the 31 October
          outer deadline for the previous financial year.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Adverse findings and corrective action">
        <p>
          If an audit identifies adverse findings, the Research Analyst must
          submit those findings together with the action taken. For an
          individual Research Analyst, the submission is to be duly approved
          by the individual Research Analyst. The applicable approval
          requirement for a non-individual Research Analyst or Research
          Entity is by its management.
        </p>
        <p className="mt-3">
          The website must publish adverse audit findings, if any, together
          with the action taken. KARDB will update this disclosure based on
          the actual audit report and the actions documented in response.
          No finding is presumed to be nil before the audit has been
          completed.
        </p>
      </InfoBlock>

      <InfoBlock title="5. Client-level segregation certificate">
        <p>
          The Master Circular also requires an annual certificate confirming
          compliance with the client-level segregation requirements. The
          certificate must be maintained on record and form part of the
          annual compliance audit.
        </p>
        <p className="mt-3">
          The certificate must be obtained from a professional or auditor
          permitted under the applicable SEBI requirements. The exact
          professional eligibility and the applicability of the underlying
          segregation requirements must be checked against KARDB's legal
          structure and actual client arrangements.
        </p>
      </InfoBlock>

      <InfoBlock title="6. Website disclosure and client access">
        <p>Under the applicable SEBI framework, a Research Analyst or Research Entity must:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Publish the status of the annual compliance audit report on its website.</li>
          <li>Publish adverse audit findings, if any, together with the action taken.</li>
          <li>Provide the compliance audit report to its clients.</li>
        </ul>
        <p className="mt-4">
          KARDB will update the audit-status disclosure for the relevant
          financial year using the actual audit progress and report. Where
          the audit has not yet been completed, the website will say so
          rather than imply that an audit or certification has taken place.
        </p>
      </InfoBlock>

      <InfoBlock title="7. KARDB annual audit status">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <tbody>
              <tr className="border-b border-slate-700">
                <td className="py-3 pr-4 text-slate-400">SEBI Research Analyst registration</td>
                <td className="py-3 font-medium">Granted – effective 17 December 2026 (INH000033293)</td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 pr-4 text-slate-400">BSE enlistment</td>
                <td className="py-3 font-medium">Effective 17 December 2026 (No. 7839)</td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 pr-4 text-slate-400">Financial year under review</td>
                <td className="py-3 font-medium">FY 2026–27</td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 pr-4 text-slate-400">Annual compliance audit</td>
                <td className="py-3 font-medium">Audit period in progress; not represented as completed</td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 pr-4 text-slate-400">Audit completion deadline</td>
                <td className="py-3 font-medium">30 September 2027</td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 pr-4 text-slate-400">Audit report submission</td>
                <td className="py-3 font-medium">Within one month of report date and no later than 31 October 2027</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-slate-400">Adverse findings / action taken</td>
                <td className="py-3 font-medium">Not yet determined; to be updated from the actual audit report</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          This status is an administrative disclosure of the audit period and
          deadlines. It is not an audit opinion, certificate or confirmation
          that every regulatory requirement has been complied with.
        </p>
      </InfoBlock>

      <InfoBlock title="8. Important clarification">
        <p>
          This page explains the annual compliance-audit framework and
          discloses the current status for FY 2026–27. It does not represent
          that an annual compliance audit has already been completed or
          that an independent compliance certification has been received.
        </p>
        <p className="mt-3">
          When the audit is completed, the status, any adverse findings and
          the corresponding action taken will be updated on the basis of
          the actual audit report and applicable regulatory submissions.
        </p>
        <p className="mt-4">
          <a href="/regulatory/sebi-registration" className={linkClass}>
            View KARDB's SEBI Registration Status
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="9. Official regulatory references">
        <p>
          The principal regulatory reference is paragraph 1.14 of Chapter I
          and paragraph 31 of Chapter VI of the SEBI Research Analysts Master
          Circular dated 6 February 2026.
        </p>
        <p className="mt-4">
          <a
            href="https://www.sebi.gov.in/legal/master-circulars/feb-2026/master-circular-for-research-analysts_99571.html"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI Research Analysts Master Circular – 6 February 2026
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://www.sebi.gov.in/legal/circulars/mar-2026/clarification-regarding-eligibility-of-members-of-the-institute-of-cost-accountants-of-india-to-conduct-annual-audit-of-research-analysts_100565.html"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI clarification on ICMAI audit eligibility – 25 March 2026
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          This webpage is an informational summary and does not replace the
          full regulations, applicable circulars, audit engagement or
          professional advice. Applicable SEBI regulations, amendments,
          circulars and directions prevail.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
