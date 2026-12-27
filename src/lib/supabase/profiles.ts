import type { User } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/types";
import type { createClient } from "@/lib/supabase/server";

type ServerClient = Awaited<ReturnType<typeof createClient>>;
export type CustomerProfile = Database["public"]["Tables"]["profiles"]["Row"];

export async function getOrCreateProfile(
  supabase: ServerClient,
  user: User,
  fallbackName?: string
): Promise<CustomerProfile | null> {
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("id,full_name,phone,avatar_url,created_at,updated_at")
    .eq("id", user.id)
    .maybeSingle();

  if (error) throw error;
  if (profile) return profile;

  const metadataName =
    typeof user.user_metadata.full_name === "string"
      ? user.user_metadata.full_name.trim()
      : "";
  const fullName = fallbackName?.trim() || metadataName;
  if (!fullName) return null;

  const { data: createdProfile, error: createError } = await supabase
    .from("profiles")
    .insert({
      id: user.id,
      full_name: fullName,
      phone:
        typeof user.user_metadata.phone === "string"
          ? user.user_metadata.phone.trim() || null
          : null
    })
    .select("id,full_name,phone,avatar_url,created_at,updated_at")
    .single();

  if (!createError) return createdProfile;
  if (createError.code !== "23505") throw createError;

  const { data: existingProfile, error: readError } = await supabase
    .from("profiles")
    .select("id,full_name,phone,avatar_url,created_at,updated_at")
    .eq("id", user.id)
    .single();

  if (readError) throw readError;
  return existingProfile;
}
