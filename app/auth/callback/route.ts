import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const requestedNext = searchParams.get("next");
  const isOAuthFlow = searchParams.get("flow") === "oauth";

  const next =
    requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/account/login";

  if (!code) {
    return NextResponse.redirect(
      new URL(
        isOAuthFlow
          ? "/account/login?error=oauth-failed"
          : "/account/login?error=recovery-link-invalid",
        origin
      )
    );
  }

  const supabase = await createClient();

  const { error: exchangeError } =
    await supabase.auth.exchangeCodeForSession(code);

  if (exchangeError) {
    return NextResponse.redirect(
      new URL(
        isOAuthFlow
          ? "/account/login?error=oauth-failed"
          : "/account/login?error=recovery-link-expired",
        origin
      )
    );
  }

  // Preserve the existing password-recovery callback behaviour.
  if (!isOAuthFlow) {
    return NextResponse.redirect(new URL(next, origin));
  }

  // OAuth users must pass the same KARDB access check as password users.
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    await supabase.auth.signOut();
    return NextResponse.redirect(
      new URL("/account/login?error=oauth-failed", origin)
    );
  }

  const { data, error: accessError } =
    await supabase.rpc("get_trial_access");

  if (accessError || !Array.isArray(data) || data.length === 0) {
    await supabase.auth.signOut();
    return NextResponse.redirect(
      new URL("/account/login?error=access-verification", origin)
    );
  }

  const access = data[0];

  if (access.is_admin === true) {
    return NextResponse.redirect(new URL("/admin", origin));
  }

  if (
    access.has_active_subscription === true ||
    access.is_trial_active === true
  ) {
    return NextResponse.redirect(
      new URL("/account/dashboard", origin)
    );
  }

  return NextResponse.redirect(
    new URL("/account/subscription", origin)
  );
}
