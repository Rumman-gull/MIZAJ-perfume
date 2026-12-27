import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getOrCreateProfile } from "@/lib/supabase/profiles";

function safeNextPath(next: string | null) {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return "/account";
  return next;
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const destination = new URL(safeNextPath(requestUrl.searchParams.get("next")), requestUrl.origin);
  const code = requestUrl.searchParams.get("code");
  const tokenHash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type");
  const supabase = await createClient();

  let verificationError: { message: string } | null = null;
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    verificationError = error;
  } else if (tokenHash && (type === "signup" || type === "recovery")) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type
    });
    verificationError = error;
  } else {
    verificationError = { message: "Missing or unsupported authentication callback." };
  }

  if (verificationError) {
    console.error("Supabase authentication callback failed:", verificationError.message);
    destination.pathname = "/account";
    destination.search = "?auth=callback-error";
    return NextResponse.redirect(destination);
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    destination.pathname = "/account";
    destination.search = "?auth=callback-error";
    return NextResponse.redirect(destination);
  }

  try {
    await getOrCreateProfile(supabase, user);
  } catch (profileError) {
    console.error("Could not prepare the customer's profile after verification:", profileError);
    destination.pathname = "/account";
    destination.search = "?auth=profile-error";
    return NextResponse.redirect(destination);
  }

  return NextResponse.redirect(destination);
}
