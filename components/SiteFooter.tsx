import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-5">
        <div>
          <div className="text-xl font-black text-white">
            KARDB<span aria-hidden="true" className="text-cyan-400">.</span>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Independent equity research focused on business fundamentals,
            financial performance, valuation, industry context and market
            behaviour.
          </p>
        </div>

        <nav aria-label="Platform links">
          <h2 className="font-semibold text-white">Platform</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-400">
            <Link className="block hover:text-cyan-400" href="/research">
              Research
            </Link>
            <Link className="block hover:text-cyan-400" href="/reports">
              Research Reports
            </Link>
            <Link className="block hover:text-cyan-400" href="/methodology">
              Methodology
            </Link>
            <Link className="block hover:text-cyan-400" href="/pricing">
              Pricing
            </Link>
          </div>
        </nav>

        <nav aria-label="Resources links">
          <h2 className="font-semibold text-white">Resources</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-400">
            <Link className="block hover:text-cyan-400" href="/about">
              About
            </Link>
            <Link className="block hover:text-cyan-400" href="/faq">
              FAQ
            </Link>
            <Link className="block hover:text-cyan-400" href="/account/login">
              Login
            </Link>
            <Link className="block hover:text-cyan-400" href="/account/register">
              Register
            </Link>
            <a
              className="block hover:text-cyan-400"
              href="tel:+917290983117"
            >
              Contact: +91 7290983117
            </a>
          </div>
        </nav>

        <nav aria-label="KARDB social media">
          <h2 className="font-semibold text-white">Follow KARDB</h2>

          <div className="mt-4 space-y-4 text-sm text-slate-400">
            <a
              href="https://www.instagram.com/kardb.research/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KARDB on Instagram (opens in a new tab)"
              className="flex items-center gap-3 transition-colors hover:text-pink-400"
            >
              <span aria-hidden="true">◎</span>
              <span>Instagram ↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/deepak-bhandari-75545b447/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KARDB LinkedIn profile (opens in a new tab)"
              className="flex items-center gap-3 transition-colors hover:text-blue-400"
            >
              <span aria-hidden="true">in</span>
              <span>LinkedIn Profile ↗</span>
            </a>

            <a
              href="https://www.youtube.com/@kardb.research"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KARDB on YouTube (opens in a new tab)"
              className="flex items-center gap-3 transition-colors hover:text-red-400"
            >
              <span aria-hidden="true">▶</span>
              <span>YouTube ↗</span>
            </a>
          </div>
        </nav>

        <nav aria-label="Regulatory information">
          <h2 className="font-semibold text-white">Regulatory</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-400">
            <Link className="block hover:text-cyan-400" href="/regulatory">
              Regulatory Disclosures
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/sebi-registration"
            >
              SEBI Registration Details
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/investor-charter"
            >
              Investor Charter
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/complaints"
            >
              Investor Complaints
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/grievance"
            >
              Grievance Redressal
            </Link>
            <Link
  className="block hover:text-cyan-400"
  href="/regulatory/terms"
>
  Terms & Conditions
</Link>

<Link
  className="block hover:text-cyan-400"
  href="/regulatory/privacy-policy"
>
  Privacy Policy
</Link>

<Link className="block hover:text-cyan-400" href="/regulatory/mitc">
  MITC
</Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/fees"
            >
              Fee Structure
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/conflict"
            >
              Conflict of Interest
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/ai-disclosure"
            >
              AI Disclosure
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/audit"
            >
              Compliance Audit
            </Link>
            <Link
              className="block hover:text-cyan-400"
              href="/regulatory/disclaimers"
            >
              Disclaimers
            </Link>
          </div>
        </nav>
      </div>

      <div className="border-t border-slate-800 px-6 py-7 text-center text-xs leading-6 text-slate-300">
        <div className="mx-auto max-w-5xl space-y-1">
          <p className="font-semibold text-white">
            DEEPAK BHANDARI (Proprietor, Compliance & Grievance Officer) — KARDB Equity Research
          </p>
          <p>
            SEBI Registration No.: INH000033293 (Type: Individual | Validity:
            Perpetual) | BSE Enlistment No.: 7839
          </p>
          <p>
            Registered Office: 105, Third Floor, A Block, Lok Vihar,
            Pitampura, Delhi – 110034
          </p>
          <p>
            Phone:{" "}
            <a
              href="tel:+917290983117"
              className="transition hover:text-cyan-400"
            >
              +91 7290983117
            </a>
            {" | "}Client Inquiries:{" "}
            <a
              href="mailto:kardb.research@gmail.com"
              className="transition hover:text-cyan-400"
            >
              kardb.research@gmail.com
            </a>
            {" | "}Compliance &amp; Grievance:{" "}
            <a
              href="mailto:emailtodeep@gmail.com"
              className="transition hover:text-cyan-400"
            >
              emailtodeep@gmail.com
            </a>
          </p>
        </div>

        <div className="mx-auto mt-5 max-w-5xl space-y-2 text-sm">
          <p>
            Registration granted by SEBI, enlistment as RA with Exchange (BSE)
            and certification from NISM in no way guarantee performance of the
            intermediary or provide any assurance of returns to investors.
          </p>
          <p>
            Investments in the securities market are subject to market risks.
            Read all related documents carefully before investing.
          </p>
        </div>

        <nav
          aria-label="Investor grievance portals"
          className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          <a
            href="https://scores.sebi.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
          >
            SEBI SCORES 2.0 ↗
          </a>
          <a
            href="https://smartodr.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
          >
            SMART ODR ↗
          </a>
        </nav>

        <p className="mt-5">
          © {new Date().getFullYear()} KARDB. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
