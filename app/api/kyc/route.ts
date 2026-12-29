import { NextResponse, type NextRequest } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BUCKET = "client-kyc-documents";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ADMIN_EMAILS = ["emailtodeep@gmail.com", "kardb.research@gmail.com"];

function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && date <= new Date();
}

async function validateFile(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || file.size < 1 || file.size > MAX_FILE_SIZE) {
    throw new Error("Each document must be present and no larger than 5 MB.");
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const isPdf = file.type === "application/pdf" && bytes.subarray(0, 5).toString() === "%PDF-";
  const isJpeg = file.type === "image/jpeg" && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng =
    file.type === "image/png" &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));

  if (!isPdf && !isJpeg && !isPng) {
    throw new Error("Only genuine PDF, JPG or PNG documents are accepted.");
  }

  const extension = isPdf ? "pdf" : isJpeg ? "jpg" : "png";
  return { bytes, contentType: file.type, extension };
}

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error("Secure KYC storage is not configured. Please contact KARDB.");
  }

  return createSupabaseClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function POST(request: NextRequest) {
  // Enforce the same signed-in requirement at the API boundary; hiding the page alone is not sufficient.
  const sessionClient = await createClient();
  const { data: { user }, error: authError } = await sessionClient.auth.getUser();
  if (authError || !user) {
    return jsonError("Please sign in before submitting the KYC form.", 401);
  }

  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host");

  if (origin && requestHost && new URL(origin).host !== requestHost) {
    return jsonError("Invalid request origin.", 403);
  }

  let panPath: string | null = null;
  let addressPath: string | null = null;
  const submissionId = randomUUID();

  try {
    const form = await request.formData();

    // Honeypot spam check.
    if (String(form.get("website") || "").trim() !== "") {
      return jsonError("Unable to process this submission.", 400);
    }

    const required = [
      "full_name", "pan_number", "date_of_birth", "father_spouse_name",
      "gender", "marital_status", "residential_status", "mobile_number",
      "email", "address", "city", "state_ut", "pin_code", "occupation",
      "annual_income_range", "pep_status", "interested_service",
      "address_proof_type",
    ];

    const values: Record<string, string> = {};
    for (const key of required) {
      const value = String(form.get(key) || "").trim();
      if (!value) return jsonError(`Please complete the ${key.replaceAll("_", " ")} field.`);
      values[key] = value;
    }

    values.pan_number = values.pan_number.toUpperCase();

    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(values.pan_number)) {
      return jsonError("Invalid PAN format.");
    }
    if (!validDate(values.date_of_birth)) return jsonError("Please enter a valid date of birth.");
    if (!/^[0-9]{10}$/.test(values.mobile_number)) return jsonError("Mobile number must contain exactly 10 digits.");
    if (!/^[0-9]{6}$/.test(values.pin_code)) return jsonError("PIN code must contain exactly 6 digits.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return jsonError("Please enter a valid email address.");

    const validPep = ["not_pep", "pep_or_related"];
    if (!validPep.includes(String(form.get("pep_status_choice") || ""))) {
      return jsonError("Please select your PEP status.");
    }

    if (form.get("kra_ckyc_consent") !== "true" || form.get("mitc_onboarding_consent") !== "true") {
      return jsonError("Both mandatory authorizations and consents are required.");
    }

    const panFile = await validateFile(form.get("pan_document"));
    const addressFile = await validateFile(form.get("address_document"));

    const supabase = getAdminClient();

    panPath = `${submissionId}/pan-${randomUUID()}.${panFile.extension}`;
    addressPath = `${submissionId}/address-${randomUUID()}.${addressFile.extension}`;

    const panUpload = await supabase.storage.from(BUCKET).upload(panPath, panFile.bytes, {
      contentType: panFile.contentType,
      cacheControl: "0",
      upsert: false,
    });
    if (panUpload.error) throw new Error("Could not securely store the PAN document.");

    const addressUpload = await supabase.storage.from(BUCKET).upload(addressPath, addressFile.bytes, {
      contentType: addressFile.contentType,
      cacheControl: "0",
      upsert: false,
    });
    if (addressUpload.error) throw new Error("Could not securely store the address proof document.");

    const submission = {
      id: submissionId,
      full_name: values.full_name,
      pan_number: values.pan_number,
      date_of_birth: values.date_of_birth,
      father_spouse_name: values.father_spouse_name,
      gender: values.gender,
      marital_status: values.marital_status,
      residential_status: values.residential_status,
      mobile_number: values.mobile_number,
      email: values.email.toLowerCase(),
      address: values.address,
      city: values.city,
      state_ut: values.state_ut,
      pin_code: values.pin_code,
      occupation: values.occupation,
      annual_income_range: values.annual_income_range,
      pep_status: String(form.get("pep_status_choice")),
      interested_service: values.interested_service,
      address_proof_type: values.address_proof_type,
      kra_ckyc_consent: true,
      mitc_onboarding_consent: true,
      pan_document_path: panPath,
      address_document_path: addressPath,
      status: "received",
    };

    const { error: insertError } = await supabase
      .from("client_kyc_submissions")
      .insert(submission);

    if (insertError) {
  console.error("[KYC] Supabase insert failed:", {
    code: insertError.code,
    message: insertError.message,
    details: insertError.details,
    hint: insertError.hint,
  });
  throw new Error("Could not save the KYC submission securely.");
}

    // Send an alert only; never attach PAN/address documents or include PAN/DOB in email.
    let notificationSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.KARDB_KYC_FROM_EMAIL;

    if (resendKey && fromEmail) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: ADMIN_EMAILS,
          subject: "New KARDB client KYC submission",
          text: [
            "A new client KYC submission has been securely stored.",
            `Submission ID: ${submissionId}`,
            `Selected service: ${values.interested_service}`,
            "Sign in to the authorised KARDB backend to review the submission.",
            "No KYC documents or PAN/DOB details are attached to this notification.",
          ].join("\n"),
        }),
      });
      notificationSent = emailResponse.ok;
    }

    return NextResponse.json({
      success: true,
      notificationSent,
      submissionId,
    });
  } catch (error) {
    const supabase = (() => {
      try { return getAdminClient(); } catch { return null; }
    })();

    if (supabase) {
      if (panPath) await supabase.storage.from(BUCKET).remove([panPath]);
      if (addressPath) await supabase.storage.from(BUCKET).remove([addressPath]);
    }

    const message = error instanceof Error ? error.message : "Unable to process KYC submission.";
    return jsonError(message, 500);
  }
}
