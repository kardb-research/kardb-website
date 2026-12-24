import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Investor Complaints | KARDB",
  description:
    "Monthly investor complaint disclosure and grievance reporting information for KARDB Equity Research.",
  alternates: {
    canonical: "https://kardb.com/regulatory/complaints",
  },
  openGraph: {
    title: "Investor Complaints | KARDB",
    description:
      "Monthly complaint disclosure and grievance redressal information for KARDB Equity Research.",
    url: "https://kardb.com/regulatory/complaints",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Investor Complaints | KARDB",
    description:
      "Monthly investor complaint disclosure for KARDB Equity Research.",
  },
};

const tableClass = "w-full min-w-[900px] text-left text-sm";
const headClass = "border-b border-slate-700 text-slate-300";
const cellClass = "border-b border-slate-800 px-3 py-3 align-top";

export default function Page() {
  return (
    <ContentPage
      eyebrow="INVESTOR PROTECTION"
      title="Investor Complaints"
      intro="KARDB Equity Research publishes investor complaint information in accordance with the SEBI Research Analyst framework. Monthly complaint data is compiled from the complaint register and relevant records, including complaints received directly, through SEBI SCORES and from other sources."
    >
      <InfoBlock title="KARDB registration details and current reporting period">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            SEBI-registered Research Analyst
          </p>
          <p className="mt-2">SEBI Registration No.: INH000033293</p>
          <p>BSE Enlistment No.: 7839</p>
          <p>Effective date: 17 December 2026</p>
          <p className="mt-4 font-semibold">
            Current reporting period: December 2026
          </p>
          <p className="mt-2">
            The December 2026 reporting month is in progress. The month-end
            complaint position will be reconciled against KARDB's complaint
            register and published by 7 January 2027, in accordance with
            the applicable monthly disclosure timeline.
          </p>
          <p className="mt-3 text-sm text-slate-400">
            No nil or zero-complaint figure is stated before the reporting
            month has closed and the records have been verified.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="1. Monthly investor complaint data">
        <p className="mb-4">
          Prescribed disclosure format — Annexure E of the SEBI Master
          Circular for Research Analysts dated 6 February 2026.
        </p>
        <p className="mb-3 font-semibold">
          Data for the month ending: 31 December 2026
        </p>
        <div className="overflow-x-auto">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <th className="px-3 py-3">Sr. No.</th>
                <th className="px-3 py-3">Received from</th>
                <th className="px-3 py-3">Pending at end of last month</th>
                <th className="px-3 py-3">Received</th>
                <th className="px-3 py-3">Resolved*</th>
                <th className="px-3 py-3">Total pending#</th>
                <th className="px-3 py-3">Pending over 3 months</th>
                <th className="px-3 py-3">Average resolution time (days)^</th>
              </tr>
            </thead>
            <tbody>
              {[
                "Directly from investors",
                "SEBI (SCORES)",
                "Other sources (if any)",
                "Grand Total",
              ].map((source, index) => (
                <tr key={source}>
                  <td className={cellClass}>
                    {index === 3 ? "—" : index + 1}
                  </td>
                  <td className={cellClass}>
                    <strong>{source}</strong>
                  </td>
                  <td className={cellClass} colSpan={6}>
                    {index === 3
                      ? "Month-end figures to be published after reconciliation"
                      : "Reporting period in progress — figures not yet finalised"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5">
          <strong>
            Number of complaints received during the month against KARDB due
            to impersonation by another entity:
          </strong>{" "}
          To be confirmed after month-end reconciliation.
        </p>
        <div className="mt-4 space-y-2 text-sm text-slate-400">
          <p>
            * Resolved includes complaints of previous months resolved in
            the current month.
          </p>
          <p>
            # Total pending includes complaints pending as on the last day
            of the month.
          </p>
          <p>
            ^ Average resolution time is the total number of days taken to
            resolve each complaint during the month divided by the total
            number of complaints resolved during that month.
          </p>
          <p>
            Impersonation-related complaints may be adjusted from received
            and resolved totals only in accordance with the applicable
            SEBI/RAASB process. Such complaints must be closed after
            following the prescribed process.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="2. Monthly publication timeline">
        <p>
          Under paragraph 7.3 of the SEBI Master Circular for Research
          Analysts dated 6 February 2026, Research Analysts are required
          to disclose on their websites and mobile applications, if any,
          the data on complaints received against them or issues dealt
          with by them and their redressal, latest by the 7th day of the
          succeeding month, in the format prescribed in Annexure E.
        </p>
        <p className="mt-3">
          Accordingly, the December 2026 complaint disclosure is due by
          7 January 2027. Subsequent monthly disclosures will be updated
          by the 7th day of the following month.
        </p>
        <p className="mt-3">
          The disclosure is required for each applicable month, including
          a month in which no complaints are received. Where the verified
          count is nil, the published table will show zero rather than
          N/A or an unverified blank.
        </p>
      </InfoBlock>

      <InfoBlock title="3. Complaint registration and escalation">
        <p>
          Investors may submit a grievance directly to KARDB through the
          contact details and process published on the Grievance Redressal
          page. Complaints received through SEBI SCORES and other sources
          are also included in the applicable monthly reporting records.
        </p>
        <p className="mt-3">
          <a
            href="/regulatory/grievance"
            className="font-semibold text-cyan-400 underline underline-offset-4"
          >
            View KARDB Grievance Redressal Process
          </a>
        </p>
        <p className="mt-4">
          <a
            href="https://scores.sebi.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-400 underline underline-offset-4"
          >
            Open SEBI SCORES 2.0
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a
            href="https://smartodr.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-400 underline underline-offset-4"
          >
            Open SMART ODR
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="4. Official regulatory reference">
        <p>
          The monthly disclosure requirement is set out in paragraph 7.3
          and the prescribed complaint-data format is provided in
          Annexure E of the SEBI Master Circular for Research Analysts
          dated 6 February 2026.
        </p>
        <p className="mt-4">
          <a
            href="https://www.sebi.gov.in/legal/master-circulars/feb-2026/master-circular-for-research-analysts_99571.html"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-400 underline underline-offset-4"
          >
            View SEBI Research Analysts Master Circular
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          Complaint figures must be taken from KARDB's verified complaint
          register and supporting records. This page does not state
          unverified complaint counts or represent historical complaint
          performance before KARDB's registration became effective.
          Applicable laws, regulations, circulars and directions prevail.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
