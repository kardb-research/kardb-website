import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Investment Risk Disclaimers | KARDB Equity Research",
  description:
    "Important investment risk disclosures, research limitations, data-source qualifications and investor responsibilities for KARDB Equity Research.",
  alternates: {
    canonical: "https://kardb.com/regulatory/disclaimers",
  },
  openGraph: {
    title: "Investment Risk Disclaimers | KARDB Equity Research",
    description:
      "Understand the risks and limitations associated with equity research, financial analysis and market information published by KARDB.",
    url: "https://kardb.com/regulatory/disclaimers",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Investment Risk Disclaimers | KARDB Equity Research",
    description:
      "Important investment risk disclosures and research limitations for KARDB Equity Research.",
  },
};

const linkClass = "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="RISK DISCLOSURES"
      title="Investment Risk Disclaimers"
      intro="Please read these disclosures carefully before relying on KARDB's research reports, financial analysis, market information or educational material. Securities-market investments involve risk, and investors may lose part or all of their invested capital."
    >
      <InfoBlock title="Registration and scope">
        <p>
          KARDB Equity Research is registered with the Securities and Exchange
          Board of India (SEBI) as a Research Analyst (Registration No.
          INH000033293) and enlisted with BSE Limited (Enlistment No. 7839).
          Both are effective from 17 December 2026.
        </p>
        <p className="mt-3">
          Registration and enlistment do not constitute SEBI or BSE
          endorsement, a guarantee of research accuracy or assurance of
          investment returns. These disclosures apply to the research and
          information published by KARDB and should be read together with
          the relevant research report, its specific disclosures and the
          applicable client terms.
        </p>
      </InfoBlock>

      <InfoBlock title="1. Securities-market investment risk">
        <p>
          Investment in securities markets is subject to market risks.
          Investors may lose some or all of the capital invested. Security
          prices and market conditions can change rapidly and may be affected
          by economic, political, regulatory, industry and company-specific
          developments.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Share prices can fluctuate significantly and may be volatile.</li>
          <li>Liquidity constraints, trading suspensions, price gaps and corporate events may affect the ability to transact.</li>
          <li>Interest rates, inflation, currency movements and broader economic conditions may affect valuations.</li>
          <li>Company-specific events, governance issues or changes in financial performance may adversely affect securities.</li>
          <li>Past price behaviour and historical performance do not assure similar future results.</li>
        </ul>
        <p className="mt-3">
          Investors should consider their financial circumstances, investment
          objectives, time horizon and risk tolerance before making investment
          decisions.
        </p>
      </InfoBlock>

      <InfoBlock title="2. Research opinions, estimates and projections">
        <p>
          Research opinions, earnings estimates, target prices, valuation
          assessments, forecasts and technical observations involve
          assumptions, methodologies and professional judgement. They reflect
          information available as of the date and time stated in the relevant
          research communication.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Actual financial results may differ materially from estimates and projections.</li>
          <li>Valuation conclusions depend on assumptions, methods and information available at the time of analysis.</li>
          <li>Technical patterns and indicators may produce false or inconclusive signals.</li>
          <li>Research views may change when new information, events or market conditions arise.</li>
        </ul>
        <p className="mt-3">
          A target price, estimate, rating or research opinion is not a promise
          that a security will reach a particular price or deliver a specific
          return. Refer to the date, horizon, assumptions, risks and disclosures
          in each report.
        </p>
      </InfoBlock>

      <InfoBlock title="3. No assured or guaranteed returns">
        <p>
          KARDB does not promise or assure fixed returns, guaranteed profits,
          minimum returns or protection against investment losses. No
          representation about historical performance, analytical accuracy,
          valuation methodology or research process should be interpreted as
          a guarantee of future results.
        </p>
        <p className="mt-3">
          SEBI registration, BSE enlistment or NISM certification does not
          guarantee the performance of a Research Analyst or assure returns
          to investors.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Information sources and data limitations">
        <p>
          Research may use information from publicly available sources,
          including company annual reports, financial statements, stock
          exchange filings, regulatory publications, investor presentations
          and market-data providers. The relevant report may identify material
          sources and the date of the information used.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Source information may contain errors, omissions or reporting delays.</li>
          <li>Historical figures may be revised, restated or reclassified by the original source.</li>
          <li>Different sources may use different definitions, reporting periods or calculation methods.</li>
          <li>Market data may change after the date and time of publication.</li>
          <li>Some estimates or derived metrics may involve calculations or assumptions by the Research Analyst.</li>
        </ul>
        <p className="mt-3">
          Reasonable care is taken in selecting and reviewing information
          used in research. However, KARDB does not represent that every
          third-party data item is complete, current or error-free. Material
          discrepancies or limitations should be considered in the context
          of the relevant report.
        </p>
      </InfoBlock>

      <InfoBlock title="5. Valuation and financial-analysis limitations">
        <p>
          Financial ratios, discounted cash-flow models, comparable-company
          valuations, cash-flow estimates and other analytical methods are
          tools for evaluating businesses. They are not precise predictions
          of future market prices or investment outcomes.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Changes in growth, margins, capital expenditure, interest rates and discount rates can materially affect valuation estimates.</li>
          <li>Peer comparisons may be affected by differences in business models, accounting policies, capital structures and reporting periods.</li>
          <li>Accounting estimates, exceptional items and changes in business conditions may affect historical comparisons.</li>
          <li>A security trading below an estimated intrinsic value is not necessarily undervalued or suitable for every investor.</li>
        </ul>
      </InfoBlock>

      <InfoBlock title="6. Technical analysis and market indicators">
        <p>
          Technical analysis uses historical price, volume and other market
          information to assess possible trends, levels and trading
          conditions. Indicators, moving averages, support and resistance,
          momentum measures, volume analysis, breakouts, liquidity zones,
          fair value gaps and market-structure observations may be
          inconclusive or fail to anticipate future price movements.
        </p>
        <p className="mt-3">
          Technical observations are not certainty, a promise of execution
          price or a guarantee that a particular market movement will occur.
          Actual execution may differ because of liquidity, volatility,
          slippage, brokerage, taxes and other transaction costs.
        </p>
      </InfoBlock>

      <InfoBlock title="7. AI-assisted tools and automated analysis">
        <p>
          AI-assisted tools may support defined research activities such as
          document processing, data organisation, preliminary screening,
          calculations, comparisons, summarisation and drafting. The extent
          of AI use may vary by activity and service.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>AI outputs may contain inaccurate, fabricated or unsupported information.</li>
          <li>Automated calculations, classifications and summaries may contain errors.</li>
          <li>Outputs may omit relevant context or rely on incomplete or outdated information.</li>
          <li>AI-generated material is not, by itself, independently verified research or an investment recommendation.</li>
        </ul>
        <p className="mt-3">
          The Research Analyst remains responsible for research services and
          outputs. The extent of AI use for a client's research service is
          disclosed with the applicable service terms and conditions, with
          additional disclosure whenever required. Please also read the
          <a href="/regulatory/ai-disclosure" className={`ml-1 ${linkClass}`}>
            AI Usage Disclosure
          </a>.
        </p>
      </InfoBlock>

      <InfoBlock title="8. Research is not a substitute for investor assessment">
        <p>
          Research reports and other research communications provide analysis
          and opinions on the securities or subjects covered. They do not
          remove the need for investors to assess suitability in light of
          their own objectives, financial circumstances, risk tolerance and
          investment horizon.
        </p>
        <p className="mt-3">
          Investors should read the complete research report, including its
          rating or recommendation, horizon, assumptions, risks, conflicts
          and disclosures. Where appropriate, investors may seek advice from
          a suitably qualified professional regarding their individual
          circumstances.
        </p>
      </InfoBlock>

      <InfoBlock title="9. No trade execution, custody or handling of client funds">
        <p>
          KARDB provides research services. KARDB does not execute securities
          transactions on behalf of clients, operate clients' trading or
          demat accounts, hold client securities in custody or accept client
          funds for investment. Research communication does not authorise
          KARDB to carry out any transaction for an investor.
        </p>
        <p className="mt-3">
          Investors who decide to transact must do so through their own
          appropriately authorised broker or other regulated intermediary.
          Investors should not share trading passwords, OTPs or account
          credentials with KARDB or any person claiming to represent it.
        </p>
      </InfoBlock>

      <InfoBlock title="10. External websites and third-party information">
        <p>
          KARDB may provide links to external websites, public documents or
          third-party information sources for convenience and reference.
          Those websites and materials are controlled by their respective
          operators.
        </p>
        <p className="mt-3">
          KARDB does not control the availability, content, security or
          privacy practices of external websites. Users should review the
          relevant third-party terms, privacy policies and disclosures and
          independently assess information obtained from those sources.
        </p>
      </InfoBlock>

      <InfoBlock title="11. Regulatory status and standard risk warning">
        <p>
          KARDB Equity Research is a SEBI-registered Research Analyst
          (Registration No. INH000033293) and is enlisted with BSE Limited
          (Enlistment No. 7839). Both are effective from 17 December 2026.
          Registration and enlistment are not endorsements of any particular
          research report, security or recommendation.
        </p>
        <p className="mt-3">
          The following standard risk warning is reproduced for investor
          awareness and use in applicable Research Analyst communications
          and advertisements, as required:
        </p>
        <div className="mt-3 rounded-xl border border-slate-700 bg-slate-900/60 p-4">
          <p className="font-semibold">
            Investment in securities market are subject to market risks.
            Read all the related documents carefully before investing.
          </p>
        </div>
        <p className="mt-3">
          The applicable prescribed warning, format, prominence and
          placement requirements must be followed in each relevant
          communication or advertisement. Displaying this warning on this
          webpage does not by itself establish compliance for every other
          communication.
        </p>
      </InfoBlock>

      <InfoBlock title="12. Important clarification and regulatory reference">
        <p>
          These disclosures are an informational summary and do not
          constitute legal, tax, accounting or personalised investment
          advice. Research reports and services remain subject to the
          applicable SEBI Research Analyst framework, client terms and
          report-specific disclosures.
        </p>
        <p className="mt-3">
          The principal regulatory reference is the SEBI Research Analysts
          Master Circular dated 6 February 2026, read with subsequent
          amendments, circulars and directions.
        </p>
        <p className="mt-4">
          <a
            href="https://www.sebi.gov.in/legal/master-circulars/feb-2026/master-circular-for-research-analysts_99571.html"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            View SEBI Research Analysts Master Circular
          </a>
        </p>
        <p className="mt-4">
          <a href="/regulatory/sebi-registration" className={linkClass}>
            View KARDB's SEBI Registration Details
          </a>
        </p>
        <p className="mt-4 text-sm text-slate-400">
          Applicable laws, regulations, circulars and directions prevail
          over this informational summary. The date and content of each
          individual research report should be considered when relying
          on its analysis.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
