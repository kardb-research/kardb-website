"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";

const statesAndUTs = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

const services = [
  "Quarterly Research Subscription (3 Months)",
  "Half-Yearly Research Subscription (6 Months)",
  "Yearly Research Subscription (12 Months)",
  "Individual Report — Basic Research (Points 1–6)",
  "Individual Report — Detailed Research (Points 1–10)",
  "Individual Report — In-Depth Research (All 14 Points)",
];

const inputClass =
  "mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400";
const labelClass = "block text-sm font-semibold text-slate-200";
const sectionClass =
  "rounded-2xl border border-slate-700 bg-slate-900/60 p-5 sm:p-7";
const sectionTitleClass = "mb-6 text-xl font-bold text-white";

function Field({
  label,
  required = true,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={labelClass}>
      {label} {required && <span className="text-cyan-300">*</span>}
      {children}
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <Field label={label}>
      <select name={name} required defaultValue="" className={inputClass}>
        <option value="" disabled>Select an option</option>
        {options.map((option) => (
          <option key={option} value={option} className="bg-slate-950">
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

export default function ClientKYCForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pan, setPan] = useState("");
  const [mobile, setMobile] = useState("");
  const [pin, setPin] = useState("");
  const [pep, setPep] = useState("");
  const [kraConsent, setKraConsent] = useState(false);
  const [termsConsent, setTermsConsent] = useState(false);

  const canSubmit = useMemo(
    () => !pending && kraConsent && termsConsent && pep !== "",
    [pending, kraConsent, termsConsent, pep]
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const panValue = String(formData.get("pan_number") || "").toUpperCase();
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panValue)) {
      setError("Please enter a valid 10-character PAN number.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(pin)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
    for (const name of ["pan_document", "address_document"]) {
      const file = formData.get(name);
      if (!(file instanceof File) || file.size === 0) {
        setError("Please upload both required documents.");
        return;
      }
      if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
        setError("Documents must be PDF, JPG or PNG and no larger than 5 MB each.");
        return;
      }
    }

    formData.set("pan_number", panValue);
    formData.set("mobile_number", mobile);
    formData.set("pin_code", pin);
    formData.set("pep_status", pep);
    formData.set("kra_ckyc_consent", String(kraConsent));
    formData.set("mitc_onboarding_consent", String(termsConsent));

    setPending(true);
    try {
      const response = await fetch("/api/kyc", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit KYC details.");
      }

      setMessage(
        "Thank you! Your KYC details have been received by KARDB Equity Research. We will verify your status on the SEBI KRA portal and share the Standardised MITC agreement and next onboarding steps on your registered email and WhatsApp shortly."
      );
      form.reset();
      setPan("");
      setMobile("");
      setPin("");
      setPep("");
      setKraConsent(false);
      setTermsConsent(false);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>
          01. Basic Identity &amp; KRA Verification Details
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full Name (as per PAN Card)">
            <input name="full_name" required autoComplete="name" className={inputClass} />
          </Field>
          <Field label="PAN Number">
            <input
              name="pan_number"
              required
              value={pan}
              onChange={(e) => setPan(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10))}
              maxLength={10}
              pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
              title="Enter a valid PAN, for example ABCDE1234F."
              autoCapitalize="characters"
              className={inputClass}
              placeholder="ABCDE1234F"
            />
          </Field>
          <Field label="Date of Birth">
            <input name="date_of_birth" type="date" required className={inputClass} />
            <span className="mt-1 block text-xs font-normal text-slate-400">Select date (DD/MM/YYYY format will be recorded).</span>
          </Field>
          <Field label="Father's / Spouse's Name">
            <input name="father_spouse_name" required className={inputClass} />
          </Field>
          <SelectField label="Gender" name="gender" options={["Male", "Female", "Other"]} />
          <SelectField label="Marital Status" name="marital_status" options={["Single", "Married", "Other"]} />
          <SelectField
            label="Residential Status"
            name="residential_status"
            options={["Resident Indian", "NRI", "Foreign National"]}
          />
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>02. Contact &amp; Address Details</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Mobile Number (Aadhaar-linked preferred)">
            <div className="mt-2 flex">
              <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-700 bg-slate-800 px-4 text-sm text-slate-300">+91</span>
              <input
                name="mobile_number"
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                className="w-full rounded-r-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                placeholder="10-digit mobile number"
              />
            </div>
          </Field>
          <Field label="Email Address">
            <input name="email" type="email" required autoComplete="email" className={inputClass} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Permanent / Correspondence Address">
              <textarea name="address" required rows={3} className={inputClass} />
            </Field>
          </div>
          <Field label="City">
            <input name="city" required className={inputClass} />
          </Field>
          <SelectField label="State / UT" name="state_ut" options={statesAndUTs} />
          <Field label="PIN Code">
            <input
              name="pin_code"
              required
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              className={inputClass}
            />
          </Field>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>03. Regulatory &amp; PMLA Declarations</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <SelectField
            label="Occupation"
            name="occupation"
            options={[
              "Private Sector", "Public Sector", "Government Service",
              "Business", "Professional", "Student", "Retired",
              "Homemaker", "Other",
            ]}
          />
          <SelectField
            label="Annual Income Range"
            name="annual_income_range"
            options={[
              "Below ₹1 Lakh",
              "₹1 Lakh – ₹5 Lakh",
              "₹5 Lakh – ₹10 Lakh",
              "₹10 Lakh – ₹25 Lakh",
              "Above ₹25 Lakh",
            ]}
          />
        </div>

        <fieldset className="mt-7">
          <legend className="text-sm font-semibold text-slate-200">
            Politically Exposed Person (PEP) Status <span className="text-cyan-300">*</span>
          </legend>
          <div className="mt-3 space-y-3">
            {[
              ["not_pep", "I am NOT a Politically Exposed Person (PEP) or related to a PEP"],
              ["pep_or_related", "I am a Politically Exposed Person (PEP) or related to a PEP"],
            ].map(([value, label]) => (
              <label key={value} className="flex items-start gap-3 rounded-lg border border-slate-700 bg-slate-950/60 p-4 text-sm text-slate-300">
                <input
                  type="radio"
                  name="pep_status_choice"
                  value={value}
                  checked={pep === value}
                  onChange={() => setPep(value)}
                  required
                  className="mt-1 accent-cyan-400"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>04. Service Selection &amp; Document Uploads</h2>
        <div className="space-y-5">
          <SelectField label="Interested Research Service" name="interested_service" options={services} />

          <Field label="Self-Attested PAN Card Copy">
            <input name="pan_document" type="file" required accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className={`${inputClass} file:mr-4 file:rounded-md file:border-0 file:bg-cyan-400 file:px-3 file:py-2 file:text-xs file:font-bold file:text-slate-950`} />
            <span className="mt-1 block text-xs font-normal text-slate-400">PDF, JPG or PNG. Maximum 5 MB.</span>
          </Field>

          <SelectField
            label="Address Proof Document Type (OVD)"
            name="address_proof_type"
            options={[
              "Masked Aadhaar Card (First 8 digits hidden)",
              "Passport",
              "Voter ID",
              "Driving License",
            ]}
          />

          <Field label="Upload Address Proof Document">
            <input name="address_document" type="file" required accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className={`${inputClass} file:mr-4 file:rounded-md file:border-0 file:bg-cyan-400 file:px-3 file:py-2 file:text-xs file:font-bold file:text-slate-950`} />
            <span className="mt-1 block text-xs font-normal text-slate-400">PDF, JPG or PNG. Maximum 5 MB.</span>
            <span className="mt-2 block rounded-lg border border-amber-400/30 bg-amber-400/5 p-3 text-xs leading-6 text-amber-200">
              Important: If uploading Aadhaar, please upload a Masked Aadhaar (with the first 8 digits hidden). Do not enter your 12-digit Aadhaar number anywhere on this form.
            </span>
          </Field>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={sectionTitleClass}>05. Mandatory Authorizations &amp; Consent</h2>
        <div className="space-y-4">
          <label className="flex items-start gap-3 rounded-lg border border-slate-700 bg-slate-950/60 p-4 text-sm leading-6 text-slate-300">
            <input
              type="checkbox"
              checked={kraConsent}
              onChange={(e) => setKraConsent(e.target.checked)}
              className="mt-1 accent-cyan-400"
              required
            />
            <span>
              I authorize KARDB Equity Research to verify, fetch, and download my KYC records from SEBI-registered KYC Registration Agencies (KRAs) and CERSAI CKYC Registry using my PAN and Date of Birth.
            </span>
          </label>

          <label className="flex items-start gap-3 rounded-lg border border-slate-700 bg-slate-950/60 p-4 text-sm leading-6 text-slate-300">
            <input
              type="checkbox"
              checked={termsConsent}
              onChange={(e) => setTermsConsent(e.target.checked)}
              className="mt-1 accent-cyan-400"
              required
            />
            <span>
              I confirm that the details and documents submitted are true and accurate. I have read and understood the Standardised MITC (<Link href="/regulatory/mitc" className="text-cyan-300 underline">MITC</Link>), <Link href="/regulatory/investor-charter" className="text-cyan-300 underline">Investor Charter</Link>, and <Link href="/regulatory/privacy" className="text-cyan-300 underline">Privacy Policy</Link> on kardb.com, and acknowledge that research services will commence only after KYC verification, signed MITC consent, and fee payment.
            </span>
          </label>
        </div>
      </section>

      {/* Honeypot anti-spam field: keep hidden from genuine users. */}
      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </p>
      )}

      {message && (
        <div role="status" className="rounded-xl border border-cyan-400/40 bg-cyan-400/10 p-5 text-sm leading-7 text-cyan-100">
          {message}
        </div>
      )}

      <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
        <p className="text-xs leading-6 text-slate-400">
          Your submitted information and documents are stored in KARDB's private KYC storage. Documents are not placed in a public website folder and are not attached to notification emails.
        </p>
        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-5 flex min-h-14 w-full items-center justify-center rounded-lg bg-cyan-400 px-6 py-4 text-base font-extrabold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Submitting Securely..." : "Submit KYC Details for Verification"}
        </button>
        <p className="mt-3 text-center text-xs text-slate-500">
          Fields marked with * are required. Both consent checkboxes must be selected.
        </p>
      </div>
    </form>
  );
}
