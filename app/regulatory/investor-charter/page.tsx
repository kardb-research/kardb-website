import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Investor Charter | KARDB",
  description:
    "Investor Charter for KARDB Equity Research, including services, investor rights, responsibilities and grievance redressal.",
  alternates: {
    canonical: "https://kardb.com/regulatory/investor-charter",
  },
  openGraph: {
    title: "Investor Charter | KARDB",
    description:
      "Read the investor protection framework applicable to KARDB Equity Research as a SEBI-registered Research Analyst.",
    url: "https://kardb.com/regulatory/investor-charter",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Investor Charter | KARDB",
    description:
      "Investor rights, responsibilities and grievance redressal for KARDB Equity Research clients.",
  },
};

const linkClass =
  "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="INVESTOR PROTECTION"
      title="Investor Charter"
      intro="This Investor Charter summarises the investor protection framework prescribed by SEBI for Research Analysts. It is intended to help investors understand the services, rights, responsibilities and grievance redressal mechanisms relevant to their engagement with KARDB Equity Research. It should be read with the applicable client agreement, MITC and disclosures."
    >
      <InfoBlock title="KARDB Equity Research — registration details">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            SEBI-registered Research Analyst
          </p>
          <p className="mt-2">SEBI Registration No.: INH000033293</p>
          <p>BSE Enlistment No.: 7839</p>
          <p>Effective date: 17 December 2026</p>
          <p className="mt-3 text-sm text-slate-400">
            Registration and enlistment do not constitute an endorsement by
            SEBI or BSE and do not assure investment returns.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="A. Vision and mission statements for investors">
        <p>
          <strong>Vision:</strong> Invest with knowledge and safety.
        </p>
        <p className="mt-4">
          <strong>Mission:</strong> Every investor should be able to invest
          in suitable investment products based on their needs, manage and
          monitor them to meet their goals, access reports and enjoy
          financial wellness.
        </p>
      </InfoBlock>

      <InfoBlock title="B. Details of business transacted by a Research Analyst">
        <p>KARDB's Research Analyst activities include:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Publishing research reports based on research activities.</li>
          <li>Providing an independent and unbiased view on securities.</li>
          <li>
            Offering research recommendations and making applicable
            disclosures of financial interests in recommended securities.
          </li>
          <li>
            Providing recommendations based on publicly available
            information and known observations.
          </li>
          <li>Conducting an annual compliance audit as required.</li>
          <li>
            Ensuring advertisements comply with the applicable SEBI
            Advertisement Code for Research Analysts.
          </li>
          <li>
            Maintaining records of relevant interactions with clients and
            prospective clients in accordance with applicable requirements.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="C. Details of services provided to investors">
        <p className="font-semibold">1. Onboarding of clients</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Sharing the applicable terms and conditions of research services.</li>
          <li>Completing KYC requirements for fee-paying clients.</li>
          <li>
            Providing the MITC, fee information and relevant disclosures and
            obtaining the required client consent before services commence.
          </li>
        </ul>

        <p className="mt-5 font-semibold">2. Disclosures to clients</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            Disclosing material information needed for an informed decision,
            including business activities, disciplinary history, terms and
            conditions, associates, risks and conflicts of interest, as
            applicable.
          </li>
          <li>
            Disclosing the extent of use of Artificial Intelligence tools in
            providing research services, where applicable.
          </li>
          <li>
            Disclosing material conflicts of interest of third-party
            research providers when distributing their reports, or providing
            a web address directing investors to the relevant disclosures.
          </li>
          <li>
            Disclosing conflicts between research services and other
            activities of the Research Analyst, as applicable.
          </li>
        </ul>

        <p className="mt-5 font-semibold">
          3. Service standards and investor protection
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            Distributing research reports and recommendations to clients
            without discrimination, in accordance with applicable terms.
          </li>
          <li>
            Maintaining confidentiality of research reports before their
            public release.
          </li>
          <li>
            Respecting client data privacy and taking measures to prevent
            unauthorised use of confidential information.
          </li>
          <li>Disclosing service timelines and adhering to them.</li>
          <li>
            Providing clear guidance and adequate caution notices for
            complex and high-risk financial products or services, where
            applicable.
          </li>
          <li>Treating clients with honesty and integrity.</li>
          <li>
            Maintaining confidentiality unless disclosure is necessary to
            meet legal obligations or the client has provided specific
            consent.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="D. Grievance redressal mechanism and how to access it">
        <p className="font-semibold">
          1. Complaint to KARDB Equity Research
        </p>
        <p className="mt-2">
          An investor may approach KARDB with a grievance or complaint.
          KARDB shall strive to redress the grievance immediately and no
          later than 21 calendar days from receipt, in accordance with the
          applicable SEBI framework.
        </p>
        <p className="mt-3">
          <a href="/regulatory/grievance" className={linkClass}>
            View KARDB Grievance Redressal Process
          </a>
        </p>

        <p className="mt-5 font-semibold">
          2. SEBI SCORES 2.0 and RAASB review
        </p>
        <p className="mt-2">
          Investors may lodge a complaint through SCORES 2.0. The
          prescribed two-level review mechanism for complaints against
          Research Analysts involves the designated body (RAASB) at the
          first level and SEBI at the second level.
        </p>
        <p className="mt-2">
          <a
            href="https://scores.sebi.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Open SEBI SCORES 2.0
          </a>
        </p>

        <p className="mt-5 font-semibold">3. SMART ODR platform</p>
        <p className="mt-2">
          Where an investor is not satisfied with the resolution provided
          by a market participant, the investor may use the SMART ODR
          platform for online conciliation or arbitration, as applicable.
        </p>
        <p className="mt-2">
          <a
            href="https://smartodr.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Open SMART ODR
          </a>
        </p>

        <p className="mt-5">
          KARDB's monthly investor complaint data and redressal status
          should be read from the dedicated complaint disclosure page.
        </p>
        <p className="mt-2">
          <a href="/regulatory/complaints" className={linkClass}>
            View Investor Complaints Disclosure
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="E. Rights of investors">
        <p>The Investor Charter identifies the following rights:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Right to privacy and confidentiality.</li>
          <li>Right to transparent practices.</li>
          <li>Right to fair and equitable treatment.</li>
          <li>Right to adequate information.</li>
          <li>
            Right to initial and continuing disclosure of statutory and
            regulatory information.
          </li>
          <li>Right to fair and truthful advertisements.</li>
          <li>Right to awareness of service parameters and turnaround times.</li>
          <li>Right to be heard and receive satisfactory and timely grievance redressal.</li>
          <li>
            Right to exit a financial product or service according to the
            agreed terms and conditions.
          </li>
          <li>
            Right to clear guidance and caution notices for complex and
            high-risk financial products and services.
          </li>
          <li>
            Additional accessibility rights for vulnerable consumers and
            persons with disabilities.
          </li>
          <li>Right to provide feedback about financial products and services used.</li>
          <li>
            Right against coercive, unfair and one-sided clauses in
            financial agreements.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="F. Expectations from investors — responsibilities">
        <p className="font-semibold">Do's</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Always deal with a SEBI-registered Research Analyst.</li>
          <li>Verify that the Research Analyst holds a valid registration certificate.</li>
          <li>Check the SEBI registration number.</li>
          <li>Read disclosures in research reports before making investment decisions.</li>
          <li>
            Pay research fees through permitted banking channels and
            maintain receipts showing payment details. CeFCoM may be used
            where applicable.
          </li>
          <li>
            Review the relevant research recommendation before buying or
            selling securities or applying in a public offer.
          </li>
          <li>Ask relevant questions and clear doubts before acting on a recommendation.</li>
          <li>Seek clarification for complex and high-risk products and services.</li>
          <li>Understand the right to discontinue services under the agreed terms.</li>
          <li>Provide feedback about services received.</li>
          <li>
            Remember that clauses contrary to applicable regulatory
            provisions do not bind investors.
          </li>
          <li>
            Inform SEBI about any Research Analyst offering assured or
            guaranteed returns.
          </li>
        </ul>

        <p className="mt-5 font-semibold">Don'ts</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Do not provide investment funds to the Research Analyst.</li>
          <li>Do not fall for misleading advertisements or market rumours.</li>
          <li>
            Do not be attracted by limited-period discounts, incentives,
            gifts or similar inducements.
          </li>
          <li>
            Never share trading, demat or bank account login credentials,
            passwords or OTPs with a Research Analyst.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="Official regulatory references">
        <p>
          This Investor Charter is based on Annexure D of the SEBI Master
          Circular for Research Analysts dated 6 February 2026, which
          incorporates the Investor Charter circular dated 2 June 2025.
        </p>
        <p className="mt-4">
          <a
            href="https://www.sebi.gov.in/sebi_data/attachdocs/feb-2026/1770375507051.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            View SEBI Research Analysts Master Circular — 6 February 2026
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://www.sebi.gov.in/legal/circulars/jun-2025/investor-charter-for-research-analysts_94355.html"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            View SEBI Investor Charter Circular — 2 June 2025
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          This webpage is an investor-facing summary of the prescribed
          charter. It should be read with the complete SEBI Investor
          Charter, applicable client agreement, MITC and other disclosures.
          Applicable laws, regulations, circulars and directions prevail.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
