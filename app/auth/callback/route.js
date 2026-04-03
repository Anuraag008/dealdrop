import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");
  const next = searchParams.get("next") ?? "/";

  // Log everything coming in
  console.log("Auth callback received:", { code: !!code, error });

  if (error) {
    console.error(
      "OAuth error from Google:",
      error,
      searchParams.get("error_description"),
    );
    return NextResponse.redirect(
      new URL(`/error?message=${error}`, request.url),
    );
  }

  if (code) {
    const supabase = await createClient();
    const { data, error: exchangeError } =
      await supabase.auth.exchangeCodeForSession(code);

    // This will show you EXACTLY what's failing
    console.log("Exchange result:", {
      success: !!data?.session,
      error: exchangeError?.message,
    });

    if (!exchangeError) {
      return NextResponse.redirect(new URL(next, request.url));
    }

    console.error("Session exchange failed:", exchangeError);
  }

  return NextResponse.redirect(new URL("/error", request.url));
}
