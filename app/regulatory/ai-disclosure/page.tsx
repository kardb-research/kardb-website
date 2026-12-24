import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "AI Usage Disclosure | KARDB Equity Research",
  description:
    "KARDB Equity Research's disclosure on the use, extent, limitations and oversight of AI tools in research services.",
  alternates: {
    canonical: "https://kardb.com/regulatory/ai-disclosure",
  },
  openGraph: {
    title: "AI Usage Disclosure | KARDB Equity Research",
    description:
      "Understand how AI-assisted tools may support KARDB research workflows, the role of human review and the related client-data responsibilities.",
    url: "https://kardb.com/regulatory/ai-disclosure",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "AI Usage Disclosure | KARDB Equity Research",
    description:
      "KARDB's disclosure on AI-assisted research support, human oversight and client-data responsibilities.",
  },
};

const linkClass = "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="TECHNOLOGY AND RESEARCH GOVERNANCE"
      title="AI Usage Disclosure"
      intro="KARDB Equity Research may use Artificial Intelligence (AI)-assisted tools to support defined activities within its research workflow. AI is a support tool; it does not replace the independent analysis, judgement or responsibility of the Research Analyst. The extent of AI use for a client's research services is disclosed with the applicable service terms and conditions, and updated whenever required."
    >
      <InfoBlock title="Registration and disclosure scope">
        <p>
          KARDB Equity Research is registered with the Securities and Exchange
          Board of India (SEBI) as a Research Analyst (Registration No.
          INH000033293) and enlisted with BSE Limited (Enlistment No. 7839).
          Both are effective from 17 December 2026.
        </p>
        <p className="mt-3">
          This page provides a general overview. In accordance with Regulation
          19(vii) of the SEBI (Research Analysts) Regulations, 2014 and the
          applicable SEBI directions, KARDB discloses the extent of AI use in
          providing research services to the client when communicating the
          research-service terms and conditions, and makes additional
          disclosure whenever required. This website page does not replace
          that client-specific disclosure.
        </p>
      </InfoBlock>

      <InfoBlock title="1. How AI-assisted tools may support research">
        <p>
          Depending on the research assignment, AI-assisted tools may be used
          as support in activities such as:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>
            <strong>Document review:</strong> Helping extract, organise and
            summarise information from annual reports, financial statements,
            investor presentations and corporate disclosures.
          </li>
          <li>
            <strong>Data organisation:</strong> Structuring financial,
            operating and industry information for further examination.
          </li>
          <li>
            <strong>Screening support:</strong> Assisting preliminary
            comparisons of companies, sectors, financial ratios and market
            information.
          </li>
          <li>
            <strong>Analytical support:</strong> Assisting with calculations,
            comparisons, summaries and identification of items requiring
            additional verification.
          </li>
          <li>
            <strong>Drafting support:</strong> Helping organise research notes,
            explanatory material and report drafts.
          </li>
        </ul>
        <p className="mt-4">
          The use and extent of AI assistance can vary by task and report.
          AI-generated material is not treated as a verified source or as an
          independent investment recommendation.
        </p>
      </InfoBlock>

      <InfoBlock title="2. Extent of AI use and client-specific disclosure">
        <p>
          The extent of AI use may differ across research activities and
          services. KARDB communicates the applicable extent of AI use to the
          client along with the research-service terms and conditions, before
          the client accepts those terms. Additional disclosure is made
          whenever required, including where a relevant change affects the
          disclosed use of AI.
        </p>
        <p className="mt-3">
          The client disclosure is intended to explain the role AI tools play
          in the relevant service. It distinguishes AI-assisted support from
          the Research Analyst&apos;s own assessment, research conclusions
          and recommendations.
        </p>
      </InfoBlock>

      <InfoBlock title="3. Human review and research accountability">
        <p>
          AI systems can produce inaccurate, incomplete, outdated or
          misleading information. They may omit relevant context, misread
          financial terminology or generate unsupported references and
          calculations.
        </p>
        <p className="mt-3">
          AI-assisted material relied upon in a research service is subject
          to appropriate human examination and verification. Depending on
          the material, this includes:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Checking material facts against reliable source documents or data.</li>
          <li>Reviewing financial figures, assumptions and calculations.</li>
          <li>Assessing the relevance, context and limitations of the information.</li>
          <li>Reviewing the reasoning supporting research conclusions and recommendations.</li>
        </ul>
        <p className="mt-4">
          The Research Analyst remains responsible for the research service
          and its outputs. Responsibility is not transferred to an AI tool
          or its provider.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Client data, confidentiality and security">
        <p>
          Under Regulation 24(7) of the SEBI Research Analysts Regulations,
          a Research Analyst or Research Entity using AI tools for servicing
          clients remains responsible, irrespective of the scale or scenario
          of adoption, for the security, confidentiality and integrity of
          client data; the use of other information or data for research
          services; research services based on AI outputs; and compliance
          with applicable law.
        </p>
        <p className="mt-3">
          Accordingly, client information and confidential material must be
          handled with appropriate care. Client data should not be entered
          into an AI service unless the tool, purpose, data handling and
          relevant safeguards have been appropriately assessed and the use
          is permitted.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Use client information only for authorised and legitimate purposes.</li>
          <li>Limit access to confidential information to authorised persons.</li>
          <li>Consider the service provider&apos;s data handling, retention and security terms.</li>
          <li>Protect confidential information and comply with applicable privacy, security and record-retention requirements.</li>
        </ul>
      </InfoBlock>

      <InfoBlock title="5. Limitations and risks">
        <ul className="list-disc space-y-2 pl-5">
          <li>AI tools may generate incorrect facts, figures, summaries or references.</li>
          <li>Outputs may rely on incomplete, outdated or biased information.</li>
          <li>AI may misunderstand company-specific, financial or market context.</li>
          <li>Automated calculations and classifications may contain errors.</li>
          <li>AI assistance cannot ensure accuracy, investment performance or protection against loss.</li>
        </ul>
        <p className="mt-4">
          Investors should consider the complete research report, its source
          data, assumptions, valuation methods, risks and limitations rather
          than relying only on an automated summary or AI-generated output.
        </p>
      </InfoBlock>

      <InfoBlock title="6. Third-party AI tools and service providers">
        <p>
          AI-assisted activities may involve third-party software, cloud
          platforms or AI service providers. The use of a third-party tool
          does not remove KARDB&apos;s responsibility for its research
          services, client information or regulatory obligations.
        </p>
        <p className="mt-3">
          The specific tools and the extent of their use for a client&apos;s
          service are addressed through the applicable client disclosure.
          No particular provider should be understood to be used for every
          research activity or every client.
        </p>
      </InfoBlock>

      <InfoBlock title="7. Governance and ongoing review">
        <p>
          AI use in research is subject to the applicable regulatory
          requirements and the need to preserve research quality,
          confidentiality and independence. The use of AI tools, their
          intended purpose and their role in a particular service should
          be considered when preparing the relevant client disclosure.
        </p>
        <p className="mt-3">
          This public page describes the approach and responsibilities; it
          does not certify that a particular automated monitoring platform,
          AI audit system or technical control is installed. Any control or
          process represented as operational must be supported by KARDB&apos;s
          actual records and practices.
        </p>
      </InfoBlock>

      <InfoBlock title="8. Regulatory status and important clarification">
        <p>
          KARDB Equity Research is registered with SEBI as a Research Analyst
          (Registration No. INH000033293) and enlisted with BSE Limited
          (Enlistment No. 7839). Both are effective from 17 December 2026.
        </p>
        <p className="mt-3">
          Registration and enlistment do not constitute SEBI or BSE
          endorsement of AI tools, research outputs or investment
          recommendations. AI-assisted information is subject to the
          limitations described above and the disclosures in the relevant
          research report and client terms.
        </p>
        <p className="mt-4">
          <a href="/regulatory/sebi-registration" className={linkClass}>
            View KARDB&apos;s SEBI Registration Status
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="9. Official regulatory references">
        <p>
          The principal references for AI use in Research Analyst services
          include Regulation 19(vii) and Regulation 24(7) of the SEBI
          (Research Analysts) Regulations, 2014, as amended, and the
          applicable SEBI directions.
        </p>
        <p className="mt-4">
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
            href="https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&glsId=1&sid=1&ssid=3"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            SEBI – Current Regulations Listing
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          This webpage is an informational summary and does not replace the
          client-specific AI-use disclosure, research-service terms and
          conditions, applicable internal procedures or the full regulatory
          text. Applicable laws, regulations, circulars and directions
          prevail.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
