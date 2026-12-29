import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ClientKYCForm from "@/components/ClientKYCForm";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Client KYC Verification | KARDB",
  description: "Secure client KYC and onboarding form for KARDB Equity Research.",
  robots: { index: false, follow: false },
};

export default async function ClientKYCPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/account/login");
  }

  return (
    <PageShell>
      <main className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-6 md:py-16">
        <header className="mb-10">
          <p className="text-sm font-bold tracking-[0.2em] text-cyan-400">
            CLIENT ONBOARDING &amp; COMPLIANCE
          </p>
          <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            Client KYC Verification Form
          </h1>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300 sm:text-base">
            Complete your mandatory KYC details below as required under
            applicable SEBI Research Analyst and PMLA requirements. Research
            services commence only after KYC verification, signed MITC
            consent, and fee payment.
          </p>
          <p className="mt-3 text-xs leading-6 text-slate-400">
            Submit information only through this secure form. Do not enter
            your Aadhaar number. If Aadhaar is used as address proof, upload
            only a masked Aadhaar document with the first eight digits hidden.
          </p>
        </header>

        <ClientKYCForm />
      </main>
    </PageShell>
  );
}
