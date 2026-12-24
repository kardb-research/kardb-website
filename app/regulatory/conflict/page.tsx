import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Conflict of Interest Policy | KARDB Equity Research",
  description:
    "KARDB Equity Research's approach to identifying, assessing, managing and disclosing conflicts of interest in equity research.",
  alternates: {
    canonical: "https://kardb.com/regulatory/conflict",
  },
  openGraph: {
    title: "Conflict of Interest Policy | KARDB Equity Research",
    description:
      "How KARDB identifies and addresses conflicts of interest to support objective and independent research.",
    url: "https://kardb.com/regulatory/conflict",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Conflict of Interest Policy | KARDB Equity Research",
    description:
      "KARDB's approach to identifying, assessing, managing and disclosing conflicts of interest in equity research.",
  },
};

const linkClass = "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="RESEARCH GOVERNANCE"
      title="Conflict of Interest"
      intro="KARDB Equity Research seeks to maintain objectivity, independence and transparency in its research activities. Relevant actual, potential or perceived conflicts are considered during the research process and disclosed where required under applicable SEBI regulations."
    >
      <InfoBlock title="Registration and scope">
        <p>
          KARDB Equity Research is a SEBI-registered Research Analyst
          (Registration No. INH000033293) and is enlisted with BSE Limited
          (Enlistment No. 7839). Both are effective from 17 December 2026.
        </p>
        <p className="mt-3">
          This page summarises KARDB&apos;s public-facing approach to conflict
          identification and disclosure. It should be read with the applicable
          SEBI regulations, the relevant research report disclosures and the
          client terms. It does not replace the written internal policies,
          procedures and records required under the regulatory framework.
        </p>
      </InfoBlock>

      <InfoBlock title="1. Identifying conflicts during company research">
        <p>
          While researching a company, KARDB considers information and
          circumstances that may affect the objectivity of the analysis or
          create an actual, potential or perceived conflict. Depending on the
          company and the research assignment, this assessment may include:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Promoter, promoter-group and management interests and relationships.</li>
          <li>Related-party transactions and other material connected-party dealings.</li>
          <li>Shareholding patterns and relevant beneficial ownership information.</li>
          <li>Auditor, lender, customer, supplier and other material business relationships.</li>
          <li>Compensation, mandates, commercial arrangements or benefits involving the subject company.</li>
          <li>Any other circumstance that could reasonably affect research independence or the interpretation of the findings.</li>
        </ul>
        <p className="mt-4">
          These matters are considered as relevant to the company and the
          available evidence. Their presence does not by itself establish
          wrongdoing; the research will explain the facts, their potential
          implications and material limitations where appropriate.
        </p>
      </InfoBlock>

      <InfoBlock title="2. KARDB and analyst-level conflicts">
        <p>
          Conflicts can also arise from interests or relationships of the
          Research Analyst, the Research Entity, associates or relevant
          relatives, as covered by the applicable regulations. These are
          distinct from conflicts identified within the subject company.
        </p>
        <p className="mt-3">
          Before a research report or public recommendation is issued, the
          disclosures applicable to that report or appearance must be
          considered, including relevant financial interests, beneficial
          ownership, compensation and other material conflicts. The report
          should state the applicable disclosures based on the facts verified
          for that publication.
        </p>
        <p className="mt-3">
          No blanket statement that KARDB, the Research Analyst or related
          persons have no financial interest or holdings in every company is
          made on this general policy page. Readers should refer to the
          disclosures in the specific research report or public appearance.
        </p>
      </InfoBlock>

      <InfoBlock title="3. Personal trading restrictions">
        <p>
          Regulation 16 of the SEBI (Research Analysts) Regulations, 2014
          prescribes restrictions on dealings and trading by independent
          Research Analysts, individuals employed as Research Analysts and
          their associates. These include restrictions relating to securities
          recommended or followed by the Research Analyst.
        </p>
        <div className="mt-4 rounded-xl border border-slate-700 p-4">
          <p className="font-semibold text-cyan-400">Regulatory restricted period</p>
          <p className="mt-2 text-2xl font-bold">30 days before / 5 days after</p>
          <p className="mt-2">
            The regulation generally restricts dealing or trading in securities
            recommended or followed by the Research Analyst during the 30 days
            before and 5 days after publication of a research report on the
            subject company, subject to the specific provisions and exceptions
            in the regulation.
          </p>
        </div>
        <p className="mt-4">
          Regulation 16 also addresses trading contrary to a recommendation,
          certain pre-IPO acquisitions and limited exceptions subject to the
          conditions prescribed by the regulation. The full regulatory text
          governs; this summary is not an independent permission to trade.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Financial interest and beneficial ownership disclosures">
        <p>
          Regulation 19 requires specified disclosures in research reports,
          including relevant financial interests, beneficial ownership and
          other material conflicts. One specified disclosure relates to
          actual or beneficial ownership of 1% or more of the securities of
          the subject company, measured at the prescribed reference date.
        </p>
        <p className="mt-3">
          The 1% threshold is not a general exemption for smaller holdings.
          Other financial interests or material conflicts may still require
          disclosure, depending on the applicable provision and facts.
        </p>
        <p className="mt-3">
          Disclosures are made in the relevant report or public appearance in
          accordance with the applicable requirements. This page does not
          declare that any particular holding or financial interest is nil.
        </p>
      </InfoBlock>

      <InfoBlock title="5. Compensation, benefits and business relationships">
        <p>
          Where applicable, research reports must address prescribed
          disclosures concerning compensation or benefits received from the
          subject company or a third party in connection with the research,
          and specified services or relationships during the relevant
          look-back period.
        </p>
        <p className="mt-3">
          Relevant commercial relationships are considered for their potential
          impact on independence. Research conclusions are not to be shaped
          to secure or retain a commercial relationship, compensation or
          other benefit.
        </p>
      </InfoBlock>

      <InfoBlock title="6. Research independence and distribution">
        <ul className="list-disc space-y-2 pl-5">
          <li>Research conclusions should reflect the evidence and the analyst&apos;s independent assessment.</li>
          <li>Material conflicts should be identified and disclosed as required.</li>
          <li>Favourable research treatment must not be promised in exchange for business, compensation or benefits.</li>
          <li>Research reports should not be selectively shared in advance with persons who are not entitled to earlier access.</li>
          <li>Research should be kept appropriately independent from other business activities, in accordance with the applicable regulatory requirements.</li>
        </ul>
      </InfoBlock>

      <InfoBlock title="7. Public appearances and other communications">
        <p>
          Where the Research Analyst or Research Entity makes a public
          appearance or communicates a recommendation or opinion through
          public media, the applicable registration-status, financial-interest
          and other prescribed disclosures must be made at the relevant time.
          The specific requirements depend on the nature of the appearance
          and the person making the communication.
        </p>
      </InfoBlock>

      <InfoBlock title="8. Client interaction records">
        <p>
          KARDB recognises that records of service-related interactions with
          clients and prospective clients must be maintained in the form and
          for the period prescribed by the applicable SEBI regulations and
          directions. The requirements may cover interactions before
          onboarding as well as during the research-service relationship.
        </p>
        <p className="mt-3">
          The applicable rules also distinguish between call recordings and
          other legally verifiable records, including written, email or
          electronic records. Any specific exception, including the
          institutional-investor call-recording relaxation, is limited to
          the terms of the relevant SEBI direction and should not be treated
          as a general exemption from interaction records.
        </p>
      </InfoBlock>

      <InfoBlock title="9. Governance and compliance">
        <p>
          The regulatory framework requires written internal policies and
          control procedures for identifying and addressing conflicts arising
          from dealings or trading, supporting objective research and
          preserving the independence of research activities. Personal
          trading restrictions and report-level disclosures must also be
          addressed in accordance with the applicable provisions.
        </p>
        <p className="mt-3">
          KARDB considers relevant conflict factors as part of its company
          research and report-preparation process. The public summary on this
          page is not a representation that a particular register, automated
          monitoring platform, employee approval workflow or other system
          exists unless separately established and documented. Regulatory
          obligations continue to apply irrespective of whether a control is
          described on this website.
        </p>
      </InfoBlock>

      <InfoBlock title="10. Investor queries and reporting a concern">
        <p>
          Investors who have a question about a disclosure in a KARDB research
          report or believe that a material conflict has not been addressed
          may contact KARDB using the details below.
        </p>
        <p className="mt-3">
          <strong>Compliance Officer and Grievance Redressal Officer:</strong>{" "}
          Deepak Bhandari
        </p>
        <p className="mt-2">
          <strong>Phone:</strong> +91 7290983117
        </p>
        <p className="mt-2">
          <strong>Registered address:</strong> 105, Third Floor, A Block,
          Lok Vihar, Pitampura, Delhi – 110034
        </p>
        <p className="mt-4">
          <a href="/regulatory/grievance" className={linkClass}>
            View the Grievance Redressal Process
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="11. Regulatory references">
        <p>
          This page should be read with the current SEBI (Research Analysts)
          Regulations, 2014, as amended, and applicable SEBI circulars and
          directions.
        </p>
        <p className="mt-4">
          <a
            href="https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=3"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI Regulations – current regulatory listing
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://www.sebi.gov.in/sebi_data/attachdocs/feb-2026/1770375507051.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI Research Analysts Master Circular – 6 February 2026
          </a>
        </p>
        <p className="mt-3">
          <a
            href="https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1791796596784.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI Research Analysts Amendment Regulations – October 2026
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          This webpage is an investor-facing summary and is not a substitute
          for the full regulations, applicable internal policies, report-level
          disclosures or professional legal advice. If there is any
          inconsistency, the applicable law, regulations, circulars and
          directions prevail.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
