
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

const tableClass =
  "w-full min-w-[1050px] text-left text-[14px] leading-6";

const headClass =
  "border-b border-slate-700 bg-slate-900 text-slate-200";

const cellClass =
  "border-b border-slate-800 px-3 py-3 align-top text-[14px]";

const historicalYears = [
  "2021-22",
  "2022-23",
  "2023-24",
  "2024-25",
  "2025-26",
];

const months = [
  "April 2026",
  "May 2026",
  "June 2026",
  "July 2026",
  "August 2026",
  "September 2026",
  "October 2026",
  "November 2026",
  "December 2026",
  "January 2027",
  "February 2027",
  "March 2027",
];

function TableHeading({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-3 py-3 text-[13px] font-semibold leading-5">
      {children}
    </th>
  );
}

export default function Page() {
  return (
    <ContentPage
      eyebrow="INVESTOR PROTECTION"
      title="Investor Complaints"
      intro="KARDB Equity Research publishes investor complaint information in accordance with the SEBI Research Analyst framework. Monthly complaint data is compiled from the complaint register and relevant records, including complaints received directly, through SEBI SCORES and from other sources."
    >
      <InfoBlock title="KARDB registration details and reporting period">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            SEBI-registered Research Analyst
          </p>
          <p className="mt-2 text-[14px]">
            SEBI Registration No.: INH000033293
          </p>
          <p className="text-[14px]">BSE Enlistment No.: 7839</p>
          <p className="text-[14px]">
            Effective date: 17 December 2026
          </p>
          <p className="mt-4 font-semibold">
            Reporting period: December 2026
          </p>
          <p className="mt-2 text-[14px] leading-6">
            December 2026 complaint disclosure is scheduled for
            publication by 7 January 2027, following month-end
            reconciliation of the complaint register.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="1. Monthly investor complaint data">
        <p className="mb-4 text-[14px] leading-6">
          Prescribed disclosure format — Annexure E of the SEBI
          Master Circular for Research Analysts dated 6 February 2026.
        </p>

        <p className="mb-3 font-semibold">
          Data for the month ending: 31 December 2026
        </p>

        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className={tableClass}>
            <thead className={headClass}>
              <tr>
                <TableHeading>Sr. No.</TableHeading>
                <TableHeading>Received from</TableHeading>
                <TableHeading>
                  Pending at the end of last month
                </TableHeading>
                <TableHeading>Received</TableHeading>
                <TableHeading>Resolved*</TableHeading>
                <TableHeading>Total Pending#</TableHeading>
                <TableHeading>
                  Pending complaints &gt; 3 months
                </TableHeading>
                <TableHeading>
                  Average Resolution time^ (in days)
                </TableHeading>
              </tr>
            </thead>
            <tbody>
              {[
                "Directly from Investors",
                "SEBI (SCORES)",
                "Other Sources (if any)",
              ].map((source, index) => (
                <tr key={source}>
                  <td className={cellClass}>{index + 1}</td>
                  <td className={cellClass}>
                    <strong>{source}</strong>
                  </td>
                  <td className={cellClass}>0</td>
                  <td className={cellClass}>0</td>
                  <td className={cellClass}>0</td>
                  <td className={cellClass}>0</td>
                  <td className={cellClass}>0</td>
                  <td className={cellClass}>0</td>
                </tr>
              ))}

              <tr className="bg-slate-900/70 font-bold">
                <td className={cellClass}>—</td>
                <td className={cellClass}>Grand Total</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-[14px] leading-6">
          <strong>
            Number of complaints received during the month against
            KARDB due to impersonation by another entity:
          </strong>{" "}
          0
        </p>

        <div className="mt-4 space-y-3 text-[13px] leading-6 text-slate-400">
          <p>
            * Inclusive of complaints of previous months resolved
            in the current month.
          </p>
          <p>
            # Inclusive of complaints pending as on the last day
            of the month.
          </p>
          <p>
            ^ Average Resolution time is the sum total of time
            taken to resolve each complaint, in days, in the
            current month divided by total number of complaints
            resolved in the current month.
          </p>
          <p>
            In case of complaints received against KARDB due to
            impersonation by another entity, such complaints may
            be adjusted from received/resolved totals in
            accordance with Annexure E and must be closed after
            following the prescribed SEBI/RAASB process.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="2. Trend of monthly disposal of complaints">
        <p className="mb-4 text-[14px] leading-6">
          Financial-year-wise monthly complaint disposal trend.
          The reporting year runs from April 2026 to March 2027.
        </p>

        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full min-w-[850px] text-left text-[14px] leading-6">
            <thead className={headClass}>
              <tr>
                <TableHeading>Sr. No.</TableHeading>
                <TableHeading>Month</TableHeading>
                <TableHeading>
                  Carried forward from previous month
                </TableHeading>
                <TableHeading>Received</TableHeading>
                <TableHeading>Resolved*</TableHeading>
                <TableHeading>Pending#</TableHeading>
              </tr>
            </thead>
            <tbody>
              {months.map((month, index) => {
                const isDecember = index === 8;
                const isBeforeRegistration = index < 8;
                const isFutureMonth = index > 8;

                const value = isDecember ? "0" : "—";

                return (
                  <tr key={month}>
                    <td className={cellClass}>{index + 1}</td>
                    <td className={cellClass}>
                      <strong>{month}</strong>
                      {isBeforeRegistration && (
                        <p className="mt-1 text-[12px] text-slate-400">
                          Before registration effective date
                        </p>
                      )}
                      {isFutureMonth && (
                        <p className="mt-1 text-[12px] text-slate-400">
                          Future reporting month
                        </p>
                      )}
                    </td>
                    <td className={cellClass}>{value}</td>
                    <td className={cellClass}>{value}</td>
                    <td className={cellClass}>{value}</td>
                    <td className={cellClass}>{value}</td>
                  </tr>
                );
              })}

              <tr className="bg-slate-900/70 font-bold">
                <td className={cellClass}>—</td>
                <td className={cellClass}>Grand Total</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-2 text-[13px] leading-6 text-slate-400">
          <p>
            * Inclusive of complaints of previous months resolved
            in the current month.
          </p>
          <p>
            # Inclusive of complaints pending as on the last day
            of the month.
          </p>
          <p>
            — indicates a period before KARDB's registration
            became effective or a future reporting month for which
            the reporting period has not yet commenced.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="3. Trend of annual disposal of complaints">
        <p className="mb-4 text-[14px] leading-6">
          Annual trend of complaints received and disposed of,
          in the format prescribed under Annexure E.
        </p>

        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full min-w-[850px] text-left text-[14px] leading-6">
            <thead className={headClass}>
              <tr>
                <TableHeading>Sr. No.</TableHeading>
                <TableHeading>Year</TableHeading>
                <TableHeading>
                  Carried forward from previous year
                </TableHeading>
                <TableHeading>Received</TableHeading>
                <TableHeading>Resolved*</TableHeading>
                <TableHeading>Pending#</TableHeading>
              </tr>
            </thead>
            <tbody>
              {historicalYears.map((year, index) => (
                <tr key={year}>
                  <td className={cellClass}>{index + 1}</td>
                  <td className={cellClass}>
                    <strong>{year}</strong>
                  </td>
                  <td className={cellClass}>—</td>
                  <td className={cellClass}>—</td>
                  <td className={cellClass}>—</td>
                  <td className={cellClass}>—</td>
                </tr>
              ))}

              <tr>
                <td className={cellClass}>6</td>
                <td className={cellClass}>
                  <strong>2026-27</strong>
                </td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
              </tr>

              <tr className="bg-slate-900/70 font-bold">
                <td className={cellClass}>—</td>
                <td className={cellClass}>Grand Total</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
                <td className={cellClass}>0</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[13px] leading-6 text-slate-400">
          * Inclusive of complaints of previous years resolved
          in the current year.
        </p>
        <p className="mt-2 text-[13px] leading-6 text-slate-400">
          # Inclusive of complaints pending as on the last day
          of the year.
        </p>
        <p className="mt-2 text-[13px] leading-6 text-slate-400">
          — indicates a period before KARDB's registration
          became effective.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Monthly publication timeline">
        <p className="text-[14px] leading-6">
          Under paragraph 7.3 of the SEBI Master Circular for
          Research Analysts dated 6 February 2026, Research
          Analysts are required to disclose on their websites
          and mobile applications, if any, data on complaints
          received against them or issues dealt with by them
          and their redressal, latest by the 7th day of the
          succeeding month, in the format prescribed in
          Annexure E.
        </p>
        <p className="mt-3 text-[14px] leading-6">
          Accordingly, the December 2026 complaint disclosure
          is due by 7 January 2027. Subsequent monthly
          disclosures will be updated by the 7th day of the
          following month.
        </p>
      </InfoBlock>

      <InfoBlock title="5. Complaint registration and escalation">
        <p className="text-[14px] leading-6">
          Investors may submit a grievance directly to KARDB
          through the contact details and process published
          on the Grievance Redressal page. Complaints received
          through SEBI SCORES and other sources are also
          included in the applicable monthly reporting records.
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

      <InfoBlock title="6. Official regulatory reference">
        <p className="text-[14px] leading-6">
          The monthly disclosure requirement is set out in
          paragraph 7.3 and the prescribed complaint-data
          format is provided in Annexure E of the SEBI
          Master Circular for Research Analysts dated
          6 February 2026.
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

        <p className="mt-4 text-[13px] leading-6 text-slate-400">
          Complaint figures must be taken from KARDB's
          verified complaint register and supporting records.
          This page does not represent historical complaint
          performance before KARDB's registration became
          effective. Applicable laws, regulations, circulars
          and directions prevail.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
