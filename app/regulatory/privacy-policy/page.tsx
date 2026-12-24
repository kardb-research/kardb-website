import type { Metadata } from "next";
import ContentPage, { InfoBlock } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Privacy Policy | KARDB",
  description:
    "Privacy Policy explaining how KARDB Equity Research collects, uses, stores and protects personal information in connection with its website and research services.",
  alternates: {
    canonical: "https://kardb.com/regulatory/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | KARDB",
    description:
      "How KARDB Equity Research handles website account information, client onboarding details and personal data.",
    url: "https://kardb.com/regulatory/privacy-policy",
    siteName: "KARDB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | KARDB",
    description:
      "Privacy and personal data handling information for KARDB Equity Research.",
  },
};

const linkClass =
  "font-semibold text-cyan-400 underline underline-offset-4";

export default function Page() {
  return (
    <ContentPage
      eyebrow="LEGAL"
      title="Privacy Policy"
      intro="This Privacy Policy explains how KARDB Equity Research (KARDB) collects, uses, stores and protects personal information when you visit the KARDB website, create an account, contact us or enquire about or receive our research services. We aim to collect only information reasonably required for these purposes and to handle it in accordance with applicable law."
    >
      <InfoBlock title="1. About KARDB">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">KARDB Equity Research</p>
          <p className="mt-2">Proprietor: Deepak Bhandari</p>
          <p>SEBI Registration No.: INH000033293</p>
          <p>BSE Enlistment No.: 7839</p>
          <p>Registered address: 105, Third Floor, A Block, Lok Vihar, Pitampura, Delhi – 110034</p>
          <p>Contact number: +91 7290983117</p>
        </div>
        <p className="mt-4">
          In this Policy, “KARDB”, “we”, “us” and “our” refer to KARDB Equity
          Research. “You” and “your” refer to a visitor, account holder,
          prospective client or client, as the context requires.
        </p>
      </InfoBlock>

      <InfoBlock title="2. Information we may collect">
        <p>
          The information we collect depends on how you interact with KARDB.
          It may include:
        </p>
        <ul className="mt-3 list-disc space-y-3 pl-5">
          <li>
            <span className="font-semibold">Account and identity details:</span>{" "}
            name, email address, login identifiers and, where provided by a
            sign-in provider, basic profile information such as profile name
            and profile picture.
          </li>
          <li>
            <span className="font-semibold">Contact and enquiry details:</span>{" "}
            telephone number, email address, communication preferences and
            information you include in an enquiry or correspondence.
          </li>
          <li>
            <span className="font-semibold">Client onboarding and KYC details:</span>{" "}
            information and documents requested for client identification,
            verification, declarations and regulatory record-keeping. At
            present, clients may be asked to send requested documents to KARDB
            by email or another specifically communicated channel; the website
            dashboard is not represented as a KYC document-upload facility.
          </li>
          <li>
            <span className="font-semibold">Service and payment records:</span>{" "}
            selected service, subscription or report details, invoices, payment
            references and related correspondence. KARDB does not ask for or
            require your bank, trading or demat passwords, PINs or OTPs.
          </li>
          <li>
            <span className="font-semibold">Technical information:</span>{" "}
            limited information that may be generated when you use the website,
            such as device and browser details, IP address, access logs,
            security events and session-related information, subject to the
            website configuration and applicable law.
          </li>
        </ul>
        <p className="mt-3">
          Please provide only information requested for the relevant purpose.
          Do not send passwords, PINs, OTPs or unrelated sensitive information.
        </p>
      </InfoBlock>

      <InfoBlock title="3. How we collect information">
        <ul className="list-disc space-y-3 pl-5">
          <li>
            Directly from you when you create or use a website account, contact
            us, submit an enquiry or communicate with KARDB.
          </li>
          <li>
            Through Google sign-in, if you choose that option. Google may
            provide basic account information such as your name, email address
            and profile picture, subject to the permissions shown during
            sign-in.
          </li>
          <li>
            From you during client onboarding, including documents or
            information sent by email when required for KYC, service
            administration or regulatory compliance.
          </li>
          <li>
            Automatically through essential website and security operations,
            to the extent enabled by the website and its hosting or technology
            providers.
          </li>
        </ul>
        <p className="mt-3">
          If additional sign-in methods, including LinkedIn, are enabled, the
          information received will be limited to the information and
          permissions disclosed by that provider at the time of sign-in.
        </p>
      </InfoBlock>

      <InfoBlock title="4. Purposes for using information">
        <p>We may use personal information for purposes such as:</p>
        <ul className="mt-3 list-disc space-y-3 pl-5">
          <li>creating, authenticating and securing website accounts;</li>
          <li>responding to enquiries and communicating with users and clients;</li>
          <li>client onboarding, KYC checks and service eligibility processes;</li>
          <li>providing and administering research services and subscriptions;</li>
          <li>processing and reconciling service fees and payment records;</li>
          <li>maintaining records and meeting applicable legal and regulatory obligations;</li>
          <li>handling complaints, grievances, disputes and legal requests;</li>
          <li>detecting, investigating and preventing fraud, misuse and security incidents; and</li>
          <li>maintaining, troubleshooting and improving the security and operation of the website.</li>
        </ul>
        <p className="mt-3">
          We will not use personal information for a materially different
          purpose unless permitted by applicable law or with any consent or
          notice required by law.
        </p>
      </InfoBlock>

      <InfoBlock title="5. Supabase and other service providers">
        <p>
          KARDB uses Supabase for website authentication and database
          functionality. Information associated with website accounts and
          related application records may therefore be processed or stored
          through Supabase infrastructure in accordance with the configuration
          of KARDB’s project and Supabase’s applicable terms and privacy
          documentation.
        </p>
        <p className="mt-3">
          We may use email, website hosting, security, payment or other
          technology providers where required to operate the website and
          provide our services. Such providers may process information on
          KARDB’s behalf or as separate service providers, depending on the
          service and their role.
        </p>
        <p className="mt-3">
          We seek to use service providers appropriate to the relevant
          function and to limit information shared with them to what is
          reasonably necessary. Their own terms and privacy notices may also
          apply to their services.
        </p>
        <p className="mt-4">
          <a
            href="https://supabase.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Supabase Privacy Policy
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="6. When information may be shared">
        <p>
          KARDB does not sell personal information. We may disclose information
          only where reasonably required for the purposes described in this
          Policy, including:
        </p>
        <ul className="mt-3 list-disc space-y-3 pl-5">
          <li>to technology and service providers supporting our operations;</li>
          <li>to regulators, exchanges, government authorities or law-enforcement agencies where disclosure is required or permitted by law;</li>
          <li>to professional advisers, auditors or legal representatives where reasonably necessary and subject to appropriate confidentiality obligations; or</li>
          <li>in connection with a legal claim, investigation, security incident or protection of rights, where permitted by law.</li>
        </ul>
        <p className="mt-3">
          We do not share client KYC documents or personal details for
          unrelated marketing by third parties.
        </p>
      </InfoBlock>

      <InfoBlock title="7. Storage, security and retention">
        <p>
          We use reasonable administrative, technical and organisational
          measures intended to protect personal information against
          unauthorised access, alteration, disclosure, loss or misuse. Access
          to information is intended to be limited to persons and service
          providers who need it for authorised purposes.
        </p>
        <p className="mt-3">
          No website, email transmission or electronic storage system can be
          guaranteed to be completely secure. Please use care when sending
          documents by email and contact us promptly if you suspect that
          information shared with KARDB has been accessed or used without
          authorisation.
        </p>
        <p className="mt-3">
          We retain information for as long as reasonably necessary for the
          purpose for which it was collected, and for the periods required by
          applicable SEBI, exchange, tax, accounting and other legal
          requirements. When information is no longer required, it will be
          deleted, anonymised or securely disposed of where reasonably
          practicable and legally permissible.
        </p>
      </InfoBlock>

      <InfoBlock title="8. Cookies and technical data">
        <p>
          The website may use essential cookies or similar technologies for
          functions such as account sessions, authentication, security and
          basic website operation. Browser settings may allow you to block or
          delete cookies, but some account or website functions may then stop
          working correctly.
        </p>
        <p className="mt-3">
          This Policy does not claim that KARDB uses advertising cookies or
          third-party analytics unless such tools are actually enabled on the
          website. If the website’s technology configuration changes
          materially, this Policy will be updated as appropriate.
        </p>
      </InfoBlock>

      <InfoBlock title="9. Your choices and requests">
        <p>
          Subject to applicable law and regulatory record-retention
          requirements, you may contact KARDB to request access to, correction
          or updating of personal information you have provided, or to raise
          a concern about its handling.
        </p>
        <p className="mt-3">
          We may need to verify your identity before acting on a request. Some
          information may need to be retained or processing may need to
          continue where required by law, regulation, an agreement or the
          establishment or defence of legal claims.
        </p>
        <p className="mt-3">
          If you use Google or another third-party sign-in provider, you can
          also manage your permissions and account settings through that
          provider. Removing a permission from a provider does not necessarily
          delete information already lawfully held by KARDB.
        </p>
      </InfoBlock>

      <InfoBlock title="10. Children’s information">
        <p>
          KARDB’s research services and client onboarding are intended for
          persons legally capable of entering into the relevant client
          relationship. We do not knowingly seek to collect personal
          information from children for independent use of research services.
          If you believe a child has provided personal information to KARDB,
          please contact us so that we can review the matter and take
          appropriate steps in accordance with applicable law.
        </p>
      </InfoBlock>

      <InfoBlock title="11. Links to third-party websites">
        <p>
          The KARDB website may contain links to third-party websites,
          platforms or documents. Those services are operated independently
          and are governed by their own privacy policies and terms. KARDB is
          not responsible for the privacy, security or content practices of
          third-party websites.
        </p>
      </InfoBlock>

      <InfoBlock title="12. Changes to this Policy">
        <p>
          We may update this Privacy Policy to reflect changes in our
          practices, website features, service providers or applicable legal
          and regulatory requirements. The revised version will be published
          on this page with an updated date. Where required by law, we will
          provide additional notice or obtain consent.
        </p>
        <p className="mt-3">
          Please review this page periodically to remain informed about how
          personal information is handled.
        </p>
      </InfoBlock>

      <InfoBlock title="13. Contact and grievance information">
        <div className="rounded-xl border border-slate-700 p-5">
          <p className="font-semibold text-cyan-400">KARDB Equity Research</p>
          <p className="mt-2">Attention: Deepak Bhandari</p>
          <p>Contact number: +91 7290983117</p>
          <p>
            Address: 105, Third Floor, A Block, Lok Vihar, Pitampura,
            Delhi – 110034
          </p>
        </div>
        <p className="mt-4">
          For privacy-related concerns or requests, contact KARDB using the
          details above or follow the published grievance process. We will
          review and respond in accordance with applicable requirements.
        </p>
        <p className="mt-4">
          <a href="/regulatory/grievance" className={linkClass}>
            View Grievance Redressal Process
          </a>
          <span className="mx-2 text-slate-500">|</span>
          <a href="/regulatory/terms" className={linkClass}>
            View Terms &amp; Conditions
          </a>
        </p>
      </InfoBlock>

      <InfoBlock title="Important note">
        <p className="text-sm text-slate-400">
          This Privacy Policy describes KARDB’s intended website and client
          information practices and should be reviewed against the actual
          website configuration, operational processes, contracts and
          applicable law before publication. It does not replace any
          regulatory notice, client agreement or statutory obligation.
        </p>
        <p className="mt-3 text-sm text-slate-400">
          Last updated: 24 December 2026.
        </p>
      </InfoBlock>
    </ContentPage>
  );
}
