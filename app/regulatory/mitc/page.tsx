
import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Most Important Terms & Conditions (MITC) | KARDB",
  description:
    "Standardised Most Important Terms and Conditions for KARDB Equity Research clients, including research fees, payment safeguards, risks and grievance redressal.",
  alternates: {
    canonical: "https://kardb.com/regulatory/mitc",
  },
  openGraph: {
    title: "Most Important Terms & Conditions (MITC) | KARDB",
    description:
      "Standardised MITC and supplementary client disclosures for KARDB Equity Research.",
    url: "https://kardb.com/regulatory/mitc",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Most Important Terms & Conditions (MITC) | KARDB",
    description:
      "Standardised MITC and supplementary client disclosures for KARDB Equity Research.",
  },
};

const linkClass =
  "text-[13px] font-semibold text-cyan-400 underline underline-offset-4";

const bodyClass = "text-[14px] leading-[1.7]";
const noteClass = "text-[13px] leading-[1.65] text-slate-400";
const sectionHeadingClass =
  "text-[18px] leading-6 font-semibold text-white";

export default function Page() {
  return (
    <ContentPage
      eyebrow="INVESTOR TERMS & CONDITIONS"
      title="Most Important Terms & Conditions (MITC)"
      intro="Standardised Most Important Terms and Conditions for research services provided by KARDB Equity Research. These terms form part of the Terms and Conditions for providing research services and must be read together with the applicable client agreement and disclosures."
    >
      <div className="[&_p]:text-[14px] [&_p]:leading-[1.7] [&_li]:text-[14px] [&_li]:leading-[1.7]">
        <InfoBlock title="KARDB Equity Research — Registration Details">
          <div className="space-y-2 rounded-xl border border-slate-700 p-5">
            <p className="font-semibold text-cyan-400">
              SEBI-registered Research Analyst
            </p>
            <p>Proprietor: Deepak Bhandari</p>
            <p>SEBI Registration No.: INH000033293</p>
            <p>SEBI Certificate No.: 2527</p>
            <p>Registration Type: Individual</p>
            <p>Registration Validity: Perpetual</p>
            <p>BSE Enlistment No.: 7839</p>
            <p>Registration and enlistment effective from 17 December 2026.</p>

            <p className={`mt-3 ${noteClass}`}>
              Registration granted by SEBI, enlistment as RA with Exchange
              (BSE) and certification from NISM in no way guarantee
              performance of the intermediary or provide any assurance
              of returns to investors.
            </p>
          </div>
        </InfoBlock>

        <InfoBlock title="Part A — Standardised Most Important Terms and Conditions">
          <p className={`mb-4 ${noteClass}`}>
            The following twelve terms reproduce the standardised MITC
            prescribed for Research Analysts, with the applicable updated
            regulatory position on advance fees.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className={sectionHeadingClass}>
                1. Research services and no trade execution
              </h3>
              <p className="mt-2">
                These terms and conditions, and consent thereon are for
                the research services provided by the Research Analyst
                (RA) and RA cannot execute/carry out any trade
                (purchase/sell transaction) on behalf of, the client.
                Thus, the clients are advised not to permit RA to execute
                any trade on their behalf.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                2. Research fees and applicable fee ceiling
              </h3>
              <p className="mt-2">
                The fee charged by RA to the client will be subject to
                the maximum of amount prescribed by SEBI/Research Analyst
                Administration and Supervisory Body (RAASB) from time to
                time (applicable only for Individual and HUF Clients).
              </p>

              <div className="mt-3 space-y-2 rounded-xl border border-slate-700 p-4">
                <p className="font-semibold text-cyan-400">Fee limit</p>
                <p className="text-[24px] leading-8 font-bold text-white">
                  ₹1,51,000 per annum per family
                </p>
                <p>
                  2.1. The current fee limit is Rs 1,51,000/- per annum
                  per family of client for all research services of the RA.
                </p>
                <p>
                  2.2. The fee limit does not include statutory charges.
                </p>
                <p>
                  2.3. The fee limits do not apply to a non-individual
                  client / accredited investor.
                </p>
              </div>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                3. Advance fees and premature termination
              </h3>
              <p className="mt-2">
                RA may charge fees in advance if agreed by the client.
                Such advance shall not exceed the period stipulated by
                SEBI; presently it is one year. In case of pre-mature
                termination of the RA services by either the client or
                the RA, the client shall be entitled to seek refund of
                proportionate fees only for unexpired period.
              </p>
              <p className={`mt-2 ${noteClass}`}>
                The one-year advance-fee limit reflects SEBI Circular
                SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/48 dated 2 April 2025
                and paragraph 1.9 of the SEBI Master Circular dated
                6 February 2026.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                4. Payment modes and CeFCoM
              </h3>
              <p className="mt-2">
                Fees to RA may be paid by the client through any of the
                specified modes like cheque, online bank transfer, UPI,
                etc. Cash payment is not allowed. Optionally the client
                can make payments through Centralized Fee Collection
                Mechanism (CeFCoM) managed by BSE Limited (i.e. currently
                recognized RAASB).
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                5. Conflicts of interest
              </h3>
              <p className="mt-2">
                The RA is required to abide by the applicable regulations/
                circulars/ directions specified by SEBI and RAASB from
                time to time in relation to disclosure and mitigation of
                any actual or potential conflict of interest. The RA will
                endeavor to promptly inform the client of any conflict
                of interest that may affect the services being rendered
                to the client.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                6. Prohibition of assured returns
              </h3>
              <p className="mt-2">
                Any assured/guaranteed/fixed returns schemes or any other
                schemes of similar nature are prohibited by law. No
                scheme of this nature shall be offered to the client by
                the RA.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                7. No guarantee of returns or accuracy
              </h3>
              <p className="mt-2">
                The RA cannot guarantee returns, profits, accuracy, or
                risk-free investments from the use of the RA’s research
                services. All opinions, projections, estimates of the RA
                are based on the analysis of available data under certain
                assumptions as of the date of preparation/publication of
                research report.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                8. Investment risks and limitations
              </h3>
              <p className="mt-2">
                Any investment made based on recommendations in research
                reports are subject to market risks, and recommendations
                do not provide any assurance of returns. There is no
                recourse to claim any losses incurred on the investments
                made based on the recommendations in the research report.
                Any reliance placed on the research report provided by
                the RA shall be as per the client’s own judgement and
                assessment of the conclusions contained in the research
                report.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                9. Registration and performance disclaimer
              </h3>
              <p className="mt-2">
                The SEBI registration, Enlistment with RAASB, and NISM
                certification do not guarantee the performance of the RA
                or assure any returns to the client.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                10. Grievance redressal and escalation
              </h3>
              <p className="mt-2">For any grievances:</p>
              <p className="mt-2">
                Step 1: the client should first contact the RA using the
                details on its website or following contact details:
              </p>

              <div className="mt-3 space-y-2 rounded-xl border border-slate-700 p-4">
                <p className="font-semibold text-cyan-400">
                  KARDB Equity Research
                </p>
                <p>Deepak Bhandari — Proprietor</p>
                <p>
                  Phone:{" "}
                  <a href="tel:+917290983117" className={linkClass}>
                    +91 7290983117
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:emailtodeep@gmail.com"
                    className={linkClass}
                  >
                    emailtodeep@gmail.com
                  </a>
                </p>
              </div>

              <p className="mt-3">
                Step 2: If the resolution is unsatisfactory, the client
                can also lodge grievances through SEBI&apos;s SCORES
                platform at{" "}
                <a
                  href="https://scores.sebi.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  www.scores.sebi.gov.in
                </a>.
              </p>

              <p className="mt-2">
                Step 3: The client may also consider the Online Dispute
                Resolution (ODR) through the Smart ODR portal at{" "}
                <a
                  href="https://smartodr.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  https://smartodr.in
                </a>.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                11. Client contact details
              </h3>
              <p className="mt-2">
                Clients are required to keep contact details, including
                email id and mobile number/s updated with the RA at all
                times.
              </p>
            </div>

            <div>
              <h3 className={sectionHeadingClass}>
                12. Login credentials and OTP security
              </h3>
              <p className="mt-2">
                The RA shall never ask for the client&apos;s login
                credentials and OTPs for the client&apos;s Trading Account
                Demat Account and Bank Account. Never share such
                information with anyone including RA.
              </p>
            </div>
          </div>
        </InfoBlock>

        <InfoBlock title="Part B — KARDB-specific supplementary disclosures">
          <h3 className={sectionHeadingClass}>
            1. Research services and fee communication
          </h3>
          <p className="mt-2">
            KARDB offers research subscriptions for different access
            periods and individual company research reports based on
            the selected research scope. Subscription access and
            individual research reports are separate offerings.
            An individual report does not require a platform subscription.
          </p>
          <p className="mt-3">
            Applicable fee schedules are shared directly with prospective
            clients upon enquiry. The agreed research service scope,
            applicable fee and terms will be communicated before
            onboarding and payment.
          </p>
          <p className="mt-3">
            Fees communicated to the client shall be read together with
            the applicable client agreement, fee disclosure and invoice.
            Tax treatment shall be determined in accordance with
            applicable law.
          </p>
          <p className="mt-3">
            <a href="/regulatory/fees" className={linkClass}>
              View Research Fee Disclosure
            </a>
            <span className="mx-2 text-slate-500">|</span>
            <a href="/pricing" className={linkClass}>
              View KARDB Pricing
            </a>
          </p>

          <div className="my-5 border-t border-slate-700" />

          <h3 className={sectionHeadingClass}>
            2. Client agreement, KYC and consent
          </h3>
          <p className="mt-2">
            Before research services commence, KARDB will provide the
            applicable client agreement, terms and conditions, MITC,
            fee information and relevant risk and conflict disclosures,
            and obtain the required client consent in a legally
            acceptable and recordable manner.
          </p>
          <p className="mt-3">
            Applicable KYC requirements must be completed for
            fee-paying clients. KRA registration of the intermediary
            does not replace the requirement to complete and verify
            each client&apos;s KYC.
          </p>
          <p className="mt-3">
            Research services will not commence and fees will not be
            charged until the required client consent and applicable
            onboarding requirements have been completed, subject to
            regulatory provisions and exceptions.
          </p>

          <div className="my-5 border-t border-slate-700" />

          <h3 className={sectionHeadingClass}>
            3. Payment safeguards
          </h3>
          <p className="mt-2">
            KARDB will provide verified payment instructions during
            client onboarding. Online checkout and automatic subscription
            activation are not enabled on the website. Clients should
            independently verify beneficiary details before making
            payment.
          </p>
          <p className="mt-3">
            Clients may refer to the optional CeFCoM mechanism for
            payment of fees to registered Research Analysts.
          </p>
          <p className="mt-3">
            <a
              href="https://www.bseindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Visit BSE India
            </a>
          </p>

          <div className="my-5 border-t border-slate-700" />

          <h3 className={sectionHeadingClass}>
            4. Conflicts and supplementary disclosures
          </h3>
          <p className="mt-2">
            KARDB will make relevant conflict-of-interest disclosures
            in research reports and other client communications, as
            applicable, and will inform clients of conflicts that may
            affect the research services.
          </p>
          <p className="mt-3">
            <a href="/regulatory/conflict" className={linkClass}>
              View Conflict of Interest Disclosure
            </a>
          </p>

          <div className="my-5 border-t border-slate-700" />

          <h3 className={sectionHeadingClass}>
            5. Grievance escalation and contact details
          </h3>
          <p className="mt-2">
            Clients should first raise grievances directly with KARDB.
            The grievance redressal and escalation process is available
            on the website.
          </p>
          <p className="mt-3">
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
              SEBI SCORES 2.0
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

        <InfoBlock title="Regulatory references and client consent">
          <p>
            The standardised MITC for Research Analysts was prescribed
            by SEBI Circular SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/20 dated
            17 February 2025. The advance-fee restriction was subsequently
            relaxed through SEBI Circular SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/48
            dated 2 April 2025. The SEBI Master Circular for Research
            Analysts dated 6 February 2026 consolidates the applicable
            regulatory requirements.
          </p>

          <p className="mt-4">
            <a
              href="https://www.sebi.gov.in/legal/circulars/feb-2025/most-important-terms-and-conditions-mitc-for-research-analysts_91965.html"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI MITC Circular — 17 February 2025
            </a>
          </p>

          <p className="mt-3">
            <a
              href="https://www.sebi.gov.in/legal/circulars/apr-2025/relaxation-of-provision-of-advance-fee-restrictions-in-case-of-investment-advisers-and-research-analysts_93251.html"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI Advance Fee Circular — 2 April 2025
            </a>
          </p>

          <p className="mt-3">
            <a
              href="https://www.sebi.gov.in/sebi_data/attachdocs/feb-2026/1770375507051.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              SEBI Master Circular — 6 February 2026
            </a>
          </p>

          <p className={`mt-5 ${noteClass}`}>
            This Standardised MITC forms part of the Terms and Conditions
            for providing research services by KARDB Equity Research.
            A copy shall be provided to the client during onboarding
            for review and consent. The applicable client agreement,
            terms and conditions, disclosures, consent records and
            applicable laws, regulations, circulars and directions
            govern the relationship.
          </p>
        </InfoBlock>
      </div>
    </ContentPage>
  );
}
