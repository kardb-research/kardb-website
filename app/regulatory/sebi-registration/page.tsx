import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "SEBI Research Analyst Registration and BSE Enlistment | KARDB",
  description:
    "Registration and enlistment particulars of Deepak Bhandari, Proprietor of KARDB Equity Research.",
  alternates: {
    canonical: "https://kardb.com/regulatory/sebi-registration",
  },
  openGraph: {
    title: "SEBI Registration and BSE Enlistment | KARDB",
    description:
      "SEBI Research Analyst Registration No. INH000033293 and BSE Enlistment No. 7839.",
    url: "https://kardb.com/regulatory/sebi-registration",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "SEBI Registration and BSE Enlistment | KARDB",
    description:
      "Official registration and enlistment particulars of KARDB Equity Research.",
  },
};

const details = [
  ["Registered name", "DEEPAK BHANDARI, Proprietor of KARDB Equity Research"],
  ["Registration category", "Research Analyst"],
  ["SEBI Registration No.", "INH000033293"],
  ["SEBI Certificate No.", "2527"],
  ["SEBI registration effective date", "17 December 2026"],
  ["BSE Enlistment No.", "7839"],
  ["BSE enlistment effective date", "17 December 2026"],
  ["BSE enlistment letter date", "21 December 2026"],
  [
    "Registered address",
    "105, Third Floor, A Block, Lok Vihar, Pitampura, Delhi – 110034",
  ],
  ["Contact number", "+91 7290983117"],
];

export default function Page() {
  return (
    <ContentPage
      eyebrow="REGULATORY DISCLOSURE"
      title="SEBI Registration and BSE Enlistment"
      intro="KARDB Equity Research, a proprietorship of Deepak Bhandari, is registered with the Securities and Exchange Board of India (SEBI) as a Research Analyst and enlisted with BSE Limited. The registration and enlistment particulars are provided below."
    >
      <InfoBlock title="Registration status">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5">
          <p className="text-xs font-bold tracking-[0.18em] text-emerald-400">
            REGISTRATION STATUS
          </p>
          <h2 className="mt-2 text-xl font-bold text-white">
            SEBI-registered Research Analyst
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            SEBI registration and BSE enlistment are effective from
            17 December 2026, subject to applicable laws, regulations,
            circulars, directions and regulatory conditions.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="Official registration and enlistment particulars">
        <dl className="grid gap-5 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-slate-400">{label}</dt>
              <dd className="mt-1 font-semibold leading-6 text-white">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </InfoBlock>

      <InfoBlock title="Regulatory clarification">
        <p>
          SEBI registration, BSE enlistment and NISM certification do not
          guarantee the performance of the Research Analyst or provide any
          assurance of returns to investors.
        </p>
        <p className="mt-4">
          Investments in securities markets are subject to market risks.
          Clients should read all related documents carefully before making
          an investment decision.
        </p>
        <p className="mt-4">
          Registration and enlistment are subject to continuing compliance
          with applicable laws, regulations, exchange bye-laws, circulars,
          directions and other regulatory requirements. They do not
          eliminate investment risk or assure any investment outcome.
        </p>
      </InfoBlock>

      <InfoBlock title="Proprietor, compliance and grievance contact">
        <p>
          <strong>DEEPAK BHANDARI</strong>, Proprietor of KARDB Equity Research
        </p>
        <p className="mt-2">
          <strong>Compliance Officer:</strong> Deepak Bhandari
        </p>
        <p className="mt-2">
          <strong>Grievance Redressal Officer:</strong> Deepak Bhandari
        </p>
        <p className="mt-2">
          105, Third Floor, A Block, Lok Vihar, Pitampura, Delhi – 110034
        </p>
        <p className="mt-2">
          Phone: <a href="tel:+917290983117">+91 7290983117</a>
        </p>
      </InfoBlock>

      <InfoBlock title="Investor information and grievance resources">
        <p>
          Investors may refer to the regulatory disclosures and grievance
          redressal information published on this website.
        </p>
        <p className="mt-4">
          <a href="/regulatory" className="font-semibold text-cyan-400 underline underline-offset-4">
            View Regulatory Disclosures
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a href="/regulatory/grievance" className="font-semibold text-cyan-400 underline underline-offset-4">
            Grievance Redressal
          </a>
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
