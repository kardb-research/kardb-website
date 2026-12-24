import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Grievance Redressal | KARDB",
  description:
    "How investors can raise grievances with KARDB Equity Research and use SEBI SCORES 2.0 and the securities-market SMART ODR mechanism.",
  alternates: {
    canonical: "https://kardb.com/regulatory/grievance",
  },
  openGraph: {
    title: "Grievance Redressal | KARDB",
    description:
      "Investor grievance contacts, redressal timelines, SEBI SCORES 2.0 and SMART ODR information.",
    url: "https://kardb.com/regulatory/grievance",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Grievance Redressal | KARDB",
    description:
      "Investor grievance contacts and escalation process for KARDB Equity Research.",
  },
};

const linkClass =
  "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="INVESTOR PROTECTION"
      title="Grievance Redressal"
      intro="KARDB Equity Research is committed to handling investor grievances promptly and fairly. This page explains how to contact KARDB, the applicable redressal timeline, and the external escalation mechanisms available under the securities-market framework."
    >
      <InfoBlock title="KARDB registration and grievance contact">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            SEBI-registered Research Analyst
          </p>
          <p className="mt-2">SEBI Registration No.: INH000033293</p>
          <p>BSE Enlistment No.: 7839</p>
          <p>Effective date: 17 December 2026</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-400">Compliance Officer</p>
              <p className="mt-1 font-semibold">Deepak Bhandari</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Grievance Redressal Officer</p>
              <p className="mt-1 font-semibold">Deepak Bhandari</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Telephone</p>
              <p className="mt-1 font-semibold">
                <a className={linkClass} href="tel:+917290983117">
                  +91 7290983117
                </a>
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Registered address</p>
              <p className="mt-1 font-semibold leading-6">
                105, Third Floor, A Block, Lok Vihar, Pitampura, Delhi – 110034
              </p>
            </div>
          </div>
        </div>
      </InfoBlock>

      <InfoBlock title="1. How to submit a grievance to KARDB">
        <p>
          Investors may raise a grievance with the Grievance Redressal
          Officer by calling the telephone number above or by sending a
          written complaint to KARDB's registered address.
        </p>
        <p className="mt-3">
          To help KARDB review the matter, please include your name and
          contact details, a clear description of the issue, relevant
          dates, the service or communication concerned, the resolution
          requested and copies of relevant supporting documents or
          correspondence.
        </p>
        <p className="mt-3">
          Please retain a copy of your complaint and any acknowledgement
          or reference details. Do not include passwords, OTPs, PINs or
          trading or demat account login credentials in a grievance
          submission.
        </p>
      </InfoBlock>

      <InfoBlock title="2. Redressal timeline">
        <p>
          Under Regulation 26B of the SEBI (Research Analysts)
          Regulations, 2014, a Research Analyst is required to redress
          investor grievances promptly and no later than 21 calendar
          days from the date of receipt of the grievance, in the manner
          specified by SEBI.
        </p>
        <p className="mt-3">
          KARDB will review the complaint, examine the information and
          supporting records, and communicate its response or action
          taken within the applicable timeline. If additional information
          is needed, KARDB may contact the investor for clarification.
        </p>
      </InfoBlock>

      <InfoBlock title="3. SEBI SCORES 2.0 — lodging and tracking complaints">
        <p>
          SCORES (SEBI Complaints Redress System) is SEBI's online
          grievance-redressal facilitation platform. Investors can use
          it to lodge and track eligible complaints against SEBI-regulated
          entities and securities-market participants.
        </p>
        <p className="mt-3">
          Investors can register, select the relevant regulated entity
          and complaint category, submit supporting information, track
          the complaint and review the Action Taken Report (ATR).
        </p>
        <p className="mt-4">
          <a
            href="https://scores.sebi.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Open SEBI SCORES 2.0
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://scores.sebi.gov.in/faqs"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Read official SCORES 2.0 FAQs
          </a>
        </p>
        <p className="mt-4">
          SCORES is not a general-purpose complaint portal for every
          website or business. Investors should select the correct
          regulated entity and complaint category.
        </p>
      </InfoBlock>

      <InfoBlock title="4. SCORES 2.0 — two-level review mechanism">
        <p>
          If an investor is dissatisfied with the Action Taken Report,
          the SCORES 2.0 process provides two levels of review, subject
          to the portal's applicable procedure and timelines.
        </p>

        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-slate-700 p-4">
            <p className="font-semibold text-cyan-400">
              Initial response by the regulated entity
            </p>
            <p className="mt-2">
              The entity is required to submit its ATR within 21 calendar
              days of receipt of the complaint on SCORES.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 p-4">
            <p className="font-semibold text-cyan-400">
              First-level review — Designated Body
            </p>
            <p className="mt-2">
              If dissatisfied with the entity's ATR, the investor may
              seek first-level review within 15 calendar days of
              receiving it. For Research Analysts, the designated body
              is the Research Analyst Administration and Supervisory
              Body (RAASB). The Designated Body is required to submit
              its ATR within 10 calendar days.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 p-4">
            <p className="font-semibold text-cyan-400">
              Second-level review — SEBI
            </p>
            <p className="mt-2">
              If dissatisfied with the Designated Body's ATR, the
              investor may seek second-level review within 15 calendar
              days of receiving it. The complaint is then taken up by
              SEBI under the SCORES process.
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-400">
          The portal may show a complaint as pending during the
          applicable review window even after an ATR has been submitted.
          Investors should follow the action history and current
          instructions displayed on SCORES.
        </p>
      </InfoBlock>

      <InfoBlock title="5. SMART ODR — online dispute resolution">
        <p>
          The securities-market Online Dispute Resolution (ODR)
          mechanism provides an online process for eligible disputes
          between investors or clients and specified regulated entities
          or market participants. Investors should first take up the
          grievance with the concerned intermediary before opting for
          the ODR process, as explained in SEBI's investor guidance.
        </p>
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-slate-700 p-4">
            <p className="font-semibold text-cyan-400">Pre-conciliation</p>
            <p className="mt-2">
              After a dispute is filed, the relevant Market Infrastructure
              Institution (MII) endeavours to facilitate an amicable
              resolution within 21 calendar days.
            </p>
          </div>
          <div className="rounded-xl border border-slate-700 p-4">
            <p className="font-semibold text-cyan-400">Conciliation</p>
            <p className="mt-2">
              If the dispute is not resolved at the pre-conciliation
              stage, it may proceed to conciliation with an independent
              conciliator. The conciliator endeavours to facilitate
              settlement within 21 calendar days. This period may be
              extended by 10 days with the consent of the parties.
            </p>
          </div>
          <div className="rounded-xl border border-slate-700 p-4">
            <p className="font-semibold text-cyan-400">Arbitration</p>
            <p className="mt-2">
              If conciliation is unsuccessful, the investor may request
              arbitration under the applicable framework. The arbitration
              process is to be concluded within 30 calendar days, which
              may be extended by 30 days with the consent of the parties.
            </p>
          </div>
        </div>
        <p className="mt-4">
          <a
            href="https://smartodr.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Open SMART ODR portal
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://investor.sebi.gov.in/smart_orr.html"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Read SEBI's SMART ODR investor guidance
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          Eligibility, filing steps, fees and procedural requirements are
          governed by the applicable SEBI framework and portal
          instructions. Please review those instructions before filing.
        </p>
      </InfoBlock>

      <InfoBlock title="6. Important points for investors">
        <ul className="list-disc space-y-3 pl-5">
          <li>
            Preserve complaint reference numbers, emails, payment
            records and supporting documents.
          </li>
          <li>
            Clearly describe the issue and the resolution being
            requested.
          </li>
          <li>
            Use the correct entity name and complaint category when
            filing on SCORES.
          </li>
          <li>
            Monitor the Action Taken Report and applicable review
            deadlines.
          </li>
          <li>
            Never share passwords, OTPs, PINs or trading and demat
            account credentials with anyone claiming to resolve a
            grievance.
          </li>
          <li>
            Refer to official SEBI and SMART ODR instructions for
            eligibility, procedures and applicable costs.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="7. Official regulatory references">
        <div className="space-y-3">
          <p>
            <a
              href="https://www.sebi.gov.in/sebi_data/attachdocs/aug-2024/1724393074737.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI (Research Analysts) Regulations, 2014 — Regulation 26B
            </a>
          </p>
          <p>
            <a
              href="https://scores.sebi.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI SCORES 2.0 portal
            </a>
          </p>
          <p>
            <a
              href="https://scores.sebi.gov.in/faqs"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SCORES 2.0 FAQs and process
            </a>
          </p>
          <p>
            <a
              href="https://investor.sebi.gov.in/smart_orr.html"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI investor guidance on SMART ODR
            </a>
          </p>
          <p>
            <a
              href="https://www.sebi.gov.in/sebi_data/attachdocs/jun-2025/1750678372996.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI Master Circular — Online Dispute Resolution framework
            </a>
          </p>
          <p>
            <a
              href="https://smartodr.in/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SMART ODR portal
            </a>
          </p>
        </div>
        <p className="mt-5 text-sm text-slate-400">
          This page is an informational summary and does not replace the
          applicable SEBI regulations, circulars, amendments or portal
          instructions, which prevail. Investors should refer to the
          official sources for the latest procedure.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
