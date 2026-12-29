
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ADMIN_EMAILS = [
  "emailtodeep@gmail.com",
  "kardb.research@gmail.com",
];

const BUCKET = "client-kyc-documents";

export async function GET() {
  try {
    // Verify logged-in user
    const sessionClient = await createClient();

    const {
      data: { user },
      error: authError,
    } = await sessionClient.auth.getUser();

    const email = user?.email?.toLowerCase() || "";

    if (authError || !user || !ADMIN_EMAILS.includes(email)) {
      return NextResponse.json(
        { error: "Not authorised." },
        { status: 403 }
      );
    }

    // Verify backend configuration
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !serviceKey) {
      return NextResponse.json(
        { error: "KYC backend is not configured." },
        { status: 503 }
      );
    }

    // Create privileged server-side client
    const adminClient = createSupabaseClient(url, serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    // Retrieve submissions
    const { data, error: queryError } = await adminClient
      .from("client_kyc_submissions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (queryError) {
      return NextResponse.json(
        { error: "Could not retrieve KYC submissions." },
        { status: 500 }
      );
    }

    // Generate temporary private document URLs
    const submissions = await Promise.all(
      (data || []).map(async (record) => {
        const [pan, address] = await Promise.all([
          adminClient.storage
            .from(BUCKET)
            .createSignedUrl(record.pan_document_path, 600),

          adminClient.storage
            .from(BUCKET)
            .createSignedUrl(record.address_document_path, 600),
        ]);

        return {
          ...record,
          pan_document_url: pan.data?.signedUrl || null,
          address_document_url: address.data?.signedUrl || null,
        };
      })
    );

    return NextResponse.json({ submissions });

  } catch {
    return NextResponse.json(
      { error: "Unable to process KYC admin request." },
      { status: 500 }
    );
  }
}
