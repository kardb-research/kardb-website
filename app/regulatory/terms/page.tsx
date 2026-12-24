import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | KARDB",
  description:
    "Terms governing access to the KARDB website and the provision of research services by KARDB Equity Research.",
  alternates: {
    canonical: "https://kardb.com/regulatory/terms",
  },
  openGraph: {
    title: "Terms & Conditions | KARDB",
    description:
      "Website use, research service conditions, fees, client responsibilities and grievance information for KARDB Equity Research.",
    url: "https://kardb.com/regulatory/terms",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms & Conditions | KARDB",
    description:
      "Website and research service terms for KARDB Equity Research.",
  },
};

const linkClass =
  "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="LEGAL"
      title="Terms & Conditions"
      intro="These Terms & Conditions govern access to the KARDB website and set out important conditions applicable to research services offered by KARDB Equity Research. Service-specific terms, the prescribed Most Important Terms and Conditions (MITC), disclosures and the client agreement will be provided to the client for review and consent before any research service is provided or fee is charged."
    >
      <InfoBlock title="1. Research Analyst registration and scope">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            SEBI-registered Research Analyst
          </p>
          <p className="mt-2">Proprietor: Deepak Bhandari</p>
          <p>SEBI Registration No.: INH000033293</p>
          <p>BSE Enlistment No.: 7839</p>
          <p>Effective date: 17 December 2026</p>
        </div>
        <p className="mt-4">
          KARDB provides research services within the scope permitted
          under the SEBI (Research Analysts) Regulations, 2014 and
          applicable circulars, directions and other requirements, as
          amended from time to time. The scope of a particular service
          is determined by its description, the applicable disclosures
          and the client terms accepted for that service.
        </p>
        <p className="mt-3">
          SEBI registration and BSE enlistment do not constitute an
          endorsement of KARDB, its research, or any investment
          recommendation, and do not assure investment returns.
        </p>
      </InfoBlock>

      <InfoBlock title="2. Website access and account use">
        <ul className="list-disc space-y-3 pl-5">
          <li>
            Users must provide accurate and current information when
            registering for or using website account facilities.
          </li>
          <li>
            Users are responsible for protecting their login credentials
            and for activity carried out through their account. They
            should notify KARDB promptly if they suspect unauthorised
            access.
          </li>
          <li>
            Users must not attempt unauthorised access, disrupt website
            operations, introduce malicious code, misuse website
            facilities or infringe the rights of others.
          </li>
          <li>
            Website registration or account creation does not by itself
            constitute acceptance as a research client, completion of
            KYC, or commencement of a paid subscription.
          </li>
          <li>
            Access to restricted research material is subject to
            applicable eligibility, onboarding, payment and consent
            requirements.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="3. Research services and client onboarding">
        <p>
          Depending on the selected service and its published scope,
          KARDB's research services may include company and fundamental
          research, financial statement and ratio analysis, industry and
          sector research, peer comparison, valuation analysis, technical
          analysis, market observations and research reports.
        </p>
        <p className="mt-3">
          Subscription plans and individual research services, their
          prices and included features are described on the Pricing page.
          The service actually provided to a client will be the service
          identified in the accepted client terms and applicable
          disclosures.
        </p>
        <p className="mt-3">
          Before onboarding, KARDB may require client information,
          applicable KYC documentation, risk-related declarations and
          other details required under the regulatory framework.
          Research services will not commence, and fees will not be
          charged, until the client has received and consented to the
          applicable terms and conditions, including the MITC, as
          required by SEBI.
        </p>
        <p className="mt-4">
          <a href="/pricing" className={linkClass}>
            View Research Services and Pricing
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="4. Nature and limitations of research">
        <ul className="list-disc space-y-3 pl-5">
          <li>
            Research may be based on publicly available information,
            company disclosures, financial statements, market data,
            third-party information, estimates and analytical
            assumptions.
          </li>
          <li>
            KARDB seeks to use sources it considers appropriate;
            however, information received from third parties or public
            sources may be incomplete, delayed, changed or contain
            inaccuracies.
          </li>
          <li>
            Research opinions, estimates, projections, targets and
            valuation outputs reflect assumptions and information
            available as of the stated research date. They may change
            without notice where the research is updated or superseded.
          </li>
          <li>
            Research recommendations involve market risk. The value of
            investments may rise or fall, and investors may lose some
            or all of the capital invested.
          </li>
          <li>
            KARDB does not promise or guarantee returns, profits,
            accuracy, uninterrupted performance or protection against
            loss. No assured, guaranteed or fixed-return scheme is
            offered.
          </li>
          <li>
            Research material is not a substitute for a client's own
            assessment of financial circumstances, objectives,
            investment horizon and risk tolerance. The client remains
            responsible for investment decisions.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="5. No trade execution, account operation or custody">
        <p>
          KARDB provides research services and does not execute or carry
          out purchase or sale transactions on behalf of clients under
          its Research Analyst registration.
        </p>
        <p className="mt-3">
          KARDB does not operate a client's trading or demat account,
          take custody of securities, or receive or hold client
          investment funds for making investments. Clients must place
          their own investment orders through their chosen authorised
          broker or platform.
        </p>
        <p className="mt-3">
          Never share trading, demat, bank or email passwords, PINs,
          OTPs or login credentials with anyone claiming to represent
          KARDB. KARDB will not ask clients to transfer investment
          funds to a personal account or to provide account access.
        </p>
      </InfoBlock>

      <InfoBlock title="6. Fees, payments and taxes">
        <p>
          Applicable subscription and individual research service fees
          are displayed on the Pricing page and will be confirmed in
          the client's service terms before onboarding and payment.
          Any change in fees or service scope will be communicated in
          accordance with the applicable terms and regulatory
          requirements.
        </p>
        <p className="mt-3">
          Fees, advance payments, fee limits, payment methods and
          refunds will be governed by the applicable SEBI requirements
          and the terms accepted by the client. Where advance fees are
          collected, the client's agreement and the then-applicable
          regulatory limit will be followed.
        </p>
        <p className="mt-3">
          Cash payments are not accepted. Clients may use the payment
          modes communicated by KARDB, such as bank transfer, cheque
          or UPI, as applicable. Clients may also use the optional
          Centralised Fee Collection Mechanism (CeFCoM), where
          available and applicable.
        </p>
        <p className="mt-3">
          Any statutory charges or taxes legally applicable to the
          service will be disclosed and collected as required by law.
          Tax treatment depends on the applicable law and KARDB's
          registration and circumstances at the relevant time.
        </p>
        <p className="mt-4">
          <a href="/regulatory/fees" className={linkClass}>
            View Fees and Charges Disclosure
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a href="/pricing" className={linkClass}>
            View Pricing
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="7. Cancellation, termination and refunds">
        <p>
          A client may request cancellation or termination of research
          services through the contact channel communicated during
          onboarding or through the grievance contact published on
          this website. The effective date and any consequences will
          be determined under the accepted client terms and applicable
          regulatory requirements.
        </p>
        <p className="mt-3">
          Where the applicable SEBI framework requires a proportionate
          refund of fees for the unexpired service period following
          premature termination, the refund will be processed in
          accordance with those requirements. No breakage fee will be
          charged where prohibited by the applicable framework.
        </p>
        <p className="mt-3">
          Any refund request should include the client's name, service
          details, payment reference and reason for the request. KARDB
          may seek additional information reasonably required to
          identify and process the request.
        </p>
      </InfoBlock>

      <InfoBlock title="8. Conflicts of interest and disclosures">
        <p>
          KARDB will make disclosures of actual or potential conflicts
          of interest in accordance with applicable SEBI requirements.
          Relevant disclosures may include financial interests,
          ownership or other relationships that are required to be
          disclosed in a research report or to a client.
        </p>
        <p className="mt-3">
          Clients should read the disclosures accompanying each
          research report and the applicable client terms. A client
          may contact KARDB using the grievance contact details if
          clarification is required about a disclosure.
        </p>
        <p className="mt-4">
          <a href="/regulatory/conflict" className={linkClass}>
            View Conflict of Interest Disclosure
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="9. Intellectual property and permitted use">
        <p>
          Website design, branding, original research reports, written
          analysis, graphics and other original KARDB materials are
          protected by applicable intellectual property laws.
        </p>
        <p className="mt-3">
          Unless permitted by law, the applicable licence or KARDB's
          prior written authorisation, users and clients must not
          reproduce, republish, resell, redistribute, modify or
          commercially exploit KARDB's research material.
        </p>
        <p className="mt-3">
          Research services and access are provided for the client
          identified in the applicable service terms. A client must
          not share paid or restricted research material with
          unauthorised persons or circulate it as their own work.
        </p>
        <p className="mt-3">
          Third-party names, trademarks, company information and
          source material remain subject to the rights and terms of
          their respective owners.
        </p>
      </InfoBlock>

      <InfoBlock title="10. Privacy, KYC and communications">
        <p>
          Personal information provided to KARDB will be collected
          and handled for purposes connected with website access,
          client onboarding, KYC, delivery of research services,
          regulatory compliance, communication, record keeping and
          grievance handling, as applicable and in accordance with
          applicable law and the relevant privacy notice.
        </p>
        <p className="mt-3">
          Clients must provide accurate information and notify KARDB
          of material changes to information supplied during
          onboarding. KYC and client records will be maintained as
          required by the applicable regulatory framework.
        </p>
        <p className="mt-3">
          Communications relating to research services may be
          recorded or retained in the manner required by applicable
          SEBI requirements. Clients should use the contact details
          and communication channels designated by KARDB.
        </p>
        <p className="mt-3">
          Please review the website Privacy Policy for further
          information about personal data handling.
        </p>
      </InfoBlock>

      <InfoBlock title="11. Grievance redressal and dispute resolution">
        <p>
          Clients may raise service-related grievances with KARDB's
          designated Grievance Redressal Officer using the contact
          details and process published on the Grievance Redressal
          page. KARDB will handle grievances in accordance with
          applicable regulatory requirements.
        </p>
        <p className="mt-3">
          Investors may also use SEBI SCORES 2.0 and the securities
          market Online Dispute Resolution (ODR) mechanism, where
          applicable and subject to the relevant eligibility and
          procedure.
        </p>
        <p className="mt-4">
          <a href="/regulatory/grievance" className={linkClass}>
            View Grievance Redressal Process
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="12. Website availability and changes">
        <p>
          KARDB endeavours to keep the website and its content
          accessible and current, but does not warrant uninterrupted
          or error-free availability. Access may be suspended or
          restricted temporarily for maintenance, security, technical
          or other operational reasons.
        </p>
        <p className="mt-3">
          Website content may be corrected, updated or withdrawn.
          Changes to client service terms will be communicated and
          implemented in accordance with the applicable agreement
          and regulatory requirements. A website update will not
          override a client's accepted service terms where consent
          or a formal variation is required.
        </p>
      </InfoBlock>

      <InfoBlock title="13. Regulatory status and important clarification">
        <p>
          KARDB Equity Research is registered with the Securities and
          Exchange Board of India (SEBI) as a Research Analyst
          (SEBI Registration No. INH000033293) and enlisted with
          BSE Limited (BSE Enlistment No. 7839). Both are effective
          from 17 December 2026.
        </p>
        <p className="mt-3">
          Registration and enlistment do not guarantee the performance
          of KARDB or assure returns to clients. Nothing on this
          website should be interpreted as a promise of investment
          performance or as a guarantee against loss.
        </p>
        <p className="mt-3">
          These website terms are to be read together with the
          applicable client agreement, MITC, research report
          disclosures, fee disclosures and privacy notice. In the
          event of inconsistency, mandatory applicable law and
          regulatory requirements prevail; service-specific client
          terms govern the relevant service to the extent permitted
          by law.
        </p>
        <p className="mt-4">
          <a href="/regulatory/sebi-registration" className={linkClass}>
            View KARDB's SEBI Registration Details
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="Official regulatory references">
        <div className="space-y-3">
          <p>
            <a
              href="https://www.sebi.gov.in/legal/master-circulars/feb-2026/master-circular-for-research-analysts_99571.html"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI Research Analysts Master Circular — February 2026
            </a>
          </p>
          <p>
            <a
              href="https://www.sebi.gov.in/legal/circulars/feb-2025/most-important-terms-and-conditions-mitc-for-research-analysts_91965.html"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI Most Important Terms and Conditions (MITC)
            </a>
          </p>
          <p>
            <a
              href="https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&glsId=1&sid=1&ssid=3"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI Research Analysts Regulations
            </a>
          </p>
        </div>
        <p className="mt-5 text-sm text-slate-400">
          This page is a website terms summary and does not replace
          the complete service-specific client agreement, standardised
          MITC, disclosures or privacy notice. The applicable laws,
          SEBI regulations, circulars, amendments and directions
          prevail. The client must review and consent to the applicable
          research service terms before service commencement or fee
          collection.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
