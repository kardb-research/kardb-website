import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Research Fee Structure | KARDB",
  description:
    "KARDB Equity Research fees, subscription plans, individual research charges and the applicable SEBI Research Analyst fee framework.",
  alternates: {
    canonical: "https://kardb.com/regulatory/fees",
  },
  openGraph: {
    title: "Research Fee Structure | KARDB",
    description:
      "View KARDB's research service fees and the applicable SEBI Research Analyst fee framework.",
    url: "https://kardb.com/regulatory/fees",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Research Fee Structure | KARDB",
    description:
      "KARDB Equity Research fees and regulatory fee disclosures.",
  },
};

const linkClass =
  "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="FEE DISCLOSURE"
      title="Research Fee Structure"
      intro="This page explains the fee-related requirements applicable to KARDB Equity Research services under the SEBI Research Analyst framework. Applicable service fees are communicated separately during client enquiry and onboarding. Services are subject to client eligibility, KYC, the applicable client agreement, MITC, disclosures and consent."
    >
      <InfoBlock title="KARDB Equity Research — registration details">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            SEBI-registered Research Analyst
          </p>
          <p className="mt-2">
            SEBI Registration No.: INH000033293
          </p>
          <p>
            SEBI Certificate No.: 2527
          </p>
          <p>
            BSE Enlistment No.: 7839
          </p>
          <p>
            Registration and enlistment effective from 17 December 2026.
          </p>
          <p className="mt-3 text-sm text-slate-400">
            Registration and enlistment do not constitute an endorsement by
            SEBI or BSE, and do not assure investment returns.
          </p>
        </div>
      </InfoBlock>

      <InfoBlock title="1. KARDB research services and fee communication">
        <p>
          KARDB offers research subscriptions for different access periods
          and individual company research reports based on the selected
          research scope. Subscription access and individual research reports
          are separate offerings. An individual report does not require a
          platform subscription.
        </p>
        <p className="mt-3">
          The available subscription periods are Quarterly, Half-Yearly and
          Yearly. Individual company research reports are offered at Basic,
          Detailed and In-Depth research levels. The applicable service scope,
          fee and terms are communicated directly to the client before
          onboarding and payment.
        </p>
        <p className="mt-3">
          Please refer to the Pricing page for the current service categories
          and research coverage. For applicable fee details, contact KARDB
          through the enquiry channels below.
        </p>
        <p className="mt-4">
          <a href="/pricing" className={linkClass}>
            View KARDB Pricing and Research Services
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="2. Fee enquiry and contact">
        <div className="grid items-center gap-6 rounded-xl border border-slate-700 p-5 md:grid-cols-2">
          <div>
            <p>
              	Subscription plans and applicable fee details will be shared individually upon enquiry through WhatsApp or email. Contact our team to understand the 		available research services and onboarding process.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://wa.me/917290983117?text=Hello%20KARDB%20Equity%20Research%20Team%2C%20I%20would%20like%20to%20know%20more%20about%20your%20research%20services%2C%20subscription%20plans%20and%20applicable%20fee%20details.%20Please%20share%20the%20information%20with%20me.%20Thank%20you."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950"
              >
                Enquire via WhatsApp
              </a>
              <a
  href="mailto:kardb.research@gmail.com?subject=KARDB%20Research%20Enquiry"
  className="inline-flex flex-col items-center justify-center rounded-lg border border-cyan-400 px-5 py-2 text-cyan-300"
>
  <span className="text-sm font-bold">Email KARDB</span>
  <span className="text-[10px] font-medium">
    kardb.research@gmail.com
  </span>
</a>
            </div>
            <p className="mt-4 text-sm">
              Phone: <a href="tel:+917290983117" className={linkClass}>+91 7290983117</a>
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="rounded-2xl bg-white p-4 shadow-xl">
              <img
                src="/kardb-whatsapp-qr.png"
                alt="Scan to connect with KARDB Equity Research on WhatsApp"
                width="256"
                height="256"
                className="h-56 w-56 object-contain md:h-64 md:w-64"
              />
            </div>
            <p className="mt-4 text-sm font-bold text-white">
              Scan to connect on WhatsApp
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Scan the QR code and send your enquiry.
            </p>
          </div>
        </div>
      </InfoBlock>

      <InfoBlock title="3. SEBI fee ceiling and applicability">
        <p>
          Under Regulation 15A of the SEBI (Research Analysts) Regulations,
          2014 and paragraph 1.9 of the SEBI Master Circular for Research
          Analysts dated 6 February 2026, Research Analysts may charge fees
          subject to the applicable requirements and must ensure that fees
          are fair and reasonable.
        </p>

        <div className="mt-4 rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">
            Current annual fee ceiling
          </p>
          <p className="mt-2 text-3xl font-bold">₹1,51,000</p>
          <p className="mt-2">
            Per annum per family for individual and HUF clients who are not
            accredited investors, across all research services provided by
            the Research Analyst.
          </p>
          <p className="mt-3 text-sm text-slate-400">
            Statutory charges are excluded from this ceiling.
          </p>
        </div>

        <p className="mt-4">
          The fee-related provisions covering the fee ceiling, payment
          methods, refunds, advance fees and breakage fees apply to individual
          and HUF clients who are not accredited investors.
        </p>
        <p className="mt-3">
          These specific fee-related provisions do not apply in the same
          manner to non-individual clients, accredited investors and
          institutional investors seeking recommendations of a proxy
          adviser. For these categories, fee terms are governed by
          bilaterally negotiated contractual terms, as applicable.
        </p>
        <p className="mt-3">
          The fee ceiling may be revised by RAASB once in three years based
          on the Cost Inflation Index, after due consultation with SEBI.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Advance fee payments">
        <p>
          A Research Analyst may collect fees in advance if the client
          agrees. Under the SEBI Master Circular dated 6 February 2026,
          advance fees must not exceed the fees for a period of one year.
        </p>
        <p className="mt-3">
          Any advance payment arrangement is subject to the applicable client
          agreement, MITC and regulatory requirements. The agreed service
          period and fee must be made clear to the client before payment.
        </p>
      </InfoBlock>

      <InfoBlock title="5. Premature termination and refunds">
        <p>
          In the event of premature termination of Research Analyst services
          in accordance with the agreed terms and conditions, the client
          must be refunded proportionate fees for the unexpired period.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            The refund is calculated proportionately for the eligible
            unexpired service period.
          </li>
          <li>
            No breakage fee is charged where the applicable SEBI provision
            prohibits it.
          </li>
          <li>
            The applicable cancellation and refund process is set out in the
            client agreement and relevant service terms.
          </li>
        </ul>
      </InfoBlock>

      <InfoBlock title="6. Payment process and permitted modes">
        <p>
          KARDB completes client onboarding and shares the applicable
          payment instructions directly with the client. Payment should be
          made only to the verified KARDB account or payment details
          communicated through the official onboarding process.
        </p>
        <p className="mt-3">
          Permitted non-cash modes may include cheque, online bank transfer,
          UPI and other permitted electronic payment methods, subject to the
          applicable MITC and payment instructions.
        </p>
        <div className="mt-4 rounded-xl border border-slate-700 p-4">
          <p className="font-semibold text-cyan-400">
            Important payment safeguards
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>Do not make cash payments for KARDB research services.</li>
            <li>
              Verify the beneficiary and payment details before transferring
              funds.
            </li>
            <li>
              Do not treat a payment as confirmation of service activation
              until KARDB confirms completion of onboarding.
            </li>
          </ul>
        </div>
        <p className="mt-3">
          Online checkout and automatic subscription activation are not
          enabled on the website. Payment instructions are provided during
          the client onboarding process.
        </p>
      </InfoBlock>

      <InfoBlock title="7. Centralised Fee Collection Mechanism (CeFCoM)">
        <p>
          KARDB will provide clients with guidance on the optional
          Centralised Fee Collection Mechanism for Investment Advisers and
          Research Analysts (CeFCoM), as required under the applicable
          framework and MITC.
        </p>
        <p className="mt-3">
          Refer to the official SEBI Master Circular and the relevant BSE
          information for the current mechanism and process.
        </p>
        <p className="mt-4">
          <a
            href="https://www.bseindia.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Visit BSE India
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="8. Statutory charges and taxes">
        <p>
	The SEBI-prescribed annual fee ceiling excludes statutory charges. KARDB Equity Research is currently not registered under GST as its turnover is within the 	statutory exemption threshold; accordingly, no GST is charged on research service fees at present. If GST or any other statutory tax or charge becomes legally 	applicable in the future, it will be disclosed in advance in the applicable fee communication and invoice.
        </p>
        <p className="mt-3">
	The fee communicated to the client should be read together with the applicable client agreement, service terms and invoice. Tax treatment is determined in 	accordance with applicable law.
        </p>
      </InfoBlock>

      <InfoBlock title="9. Client onboarding before research services">
        <p>
          Before research services commence, the client must complete the
          applicable onboarding requirements, including KYC, review and
          acceptance of the client agreement and MITC, and the required
          disclosures and consent.
        </p>
        <p className="mt-3">
          KRA registration of the intermediary does not replace the
          requirement to complete the individual client's KYC process.
        </p>
        <p className="mt-4">
          <a href="/pricing" className={linkClass}>
            View KARDB Pricing
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a href="/regulatory/mitc" className={linkClass}>
            View MITC
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a href="/regulatory/sebi-registration" className={linkClass}>
            View Registration Details
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="10. Official regulatory reference">
        <p>
          The fee framework on this page is based on paragraph 1.9 of the
          SEBI Master Circular for Research Analysts dated 6 February 2026
          and the related SEBI directions.
        </p>
        <p className="mt-4">
          <a
            href="https://www.sebi.gov.in/sebi_data/attachdocs/feb-2026/1770375507051.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            View SEBI Master Circular for Research Analysts — 6 February 2026
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          This page is an informational regulatory fee disclosure and should
          be read with the applicable client agreement, MITC and service terms. It
          does not constitute a guarantee of returns or an endorsement by
          SEBI or BSE. If there is any inconsistency, applicable laws,
          regulations, circulars and directions prevail.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
