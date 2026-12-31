
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SESSION_KEY = "kardb_regulatory_notice_seen";

export default function RegulatoryNoticeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const alreadySeen = sessionStorage.getItem(SESSION_KEY);

      if (!alreadySeen) {
        setIsOpen(true);
      } else {
        window.dispatchEvent(
          new Event("kardb:mitc-closed")
        );
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  const handleProceed = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Continue even if session storage is unavailable.
    }

    setIsOpen(false);

    window.dispatchEvent(
      new Event("kardb:mitc-closed")
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="regulatory-notice-title"
        aria-describedby="regulatory-notice-description"
        className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-slate-200 shadow-2xl"
      >
        <div className="border-b border-slate-800 px-5 py-5 sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
            KARDB Equity Research
          </p>

          <h2
            id="regulatory-notice-title"
            className="mt-2 text-[24px] leading-8 font-bold text-white"
          >
            Investor Notice & Key Terms (MITC)
          </h2>
        </div>

        <div
          id="regulatory-notice-description"
          className="max-h-[65vh] space-y-5 overflow-y-auto px-5 py-5 text-[14px] leading-[1.7] sm:px-7"
        >
          <p>
            <strong className="text-white">KARDB Equity Research</strong>{" "}
            (Proprietor: Deepak Bhandari) is a SEBI-Registered Research
            Analyst (
            <strong className="text-white">Reg. No.: INH000033293</strong>{" "}
            | <strong className="text-white">BSE Enlistment No.: 7839</strong>
            ).
          </p>

          <p className="font-medium text-white">
            Before exploring our research services, please note these key
            regulatory terms:
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-white">
                No Trade Execution
              </h3>
              <p className="mt-1">
                KARDB provides research services only and does not execute
                trades on behalf of clients.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                No Assured Returns
              </h3>
              <p className="mt-1">
                Investments in the securities market are subject to market
                risks. Registration with SEBI, enlistment with BSE, and
                NISM certification do not guarantee performance or assure
                returns.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Fee & Refund Norms
              </h3>
              <p className="mt-1">
                Fees are subject to SEBI&apos;s annual ceiling of ₹1,51,000
                per family (for Individual/HUF clients), with pro-rata
                refund applicable on premature termination.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Account Security
              </h3>
              <p className="mt-1">
                KARDB will never ask for your Demat, Trading, or Bank login
                credentials or OTPs.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-800 pt-4 sm:flex-row sm:flex-wrap">
            <Link
              href="/regulatory/mitc"
              className="font-semibold text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
            >
              Read Full Standardised MITC
            </Link>

            <Link
              href="/regulatory/investor-charter"
              className="font-semibold text-cyan-400 underline underline-offset-4 hover:text-cyan-300"
            >
              Investor Charter
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-800 bg-slate-900/70 px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={handleProceed}
            className="w-full rounded-xl bg-cyan-500 px-5 py-3 text-[14px] font-bold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            I Understand & Proceed
          </button>

          <p className="mt-3 text-center text-[12px] leading-5 text-slate-400">
            Please review the full MITC and applicable disclosures before
            subscribing to research services.
          </p>
        </div>
      </section>
    </div>
  );
}
