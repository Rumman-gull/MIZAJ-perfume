"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getOrCreateProfile } from "@/lib/supabase/profiles";

export type AccountActionState = {
  message?: string;
  error?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readPassword(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function validEmail(email: string) {
  return email.length <= 254 && emailPattern.test(email);
}

async function getRedirectOrigin() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredUrl) {
    try {
      return new URL(configuredUrl).origin;
    } catch {
      throw new Error("NEXT_PUBLIC_SITE_URL must be a valid absolute URL.");
    }
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("NEXT_PUBLIC_SITE_URL must be configured for authentication emails.");
  }

  const requestHeaders = await headers();
  const host = requestHeaders.get("host");
  if (!host) throw new Error("Could not determine the local authentication callback URL.");
  return `${host.startsWith("localhost") ? "http" : "https"}://${host}`;
}

export async function signInAction(
  _previousState: AccountActionState,
  formData: FormData
): Promise<AccountActionState> {
  const email = readText(formData, "email").toLowerCase();
  const password = readPassword(formData, "password");
  if (!validEmail(email) || password.length === 0) {
    return { error: "Enter a valid email address and password." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    console.error("Supabase sign-in failed:", error.message);
    return { error: "We could not sign you in with those details. Check them and try again." };
  }

  redirect("/account");
}

export async function signUpAction(
  _previousState: AccountActionState,
  formData: FormData
): Promise<AccountActionState> {
  const fullName = readText(formData, "full_name");
  const email = readText(formData, "email").toLowerCase();
  const password = readPassword(formData, "password");
  const confirmation = readPassword(formData, "password_confirmation");
  if (fullName.length < 2 || fullName.length > 100) {
    return { error: "Enter a name between 2 and 100 characters." };
  }
  if (!validEmail(email)) return { error: "Enter a valid email address." };
  if (password.length < 8 || password.length > 72) {
    return { error: "Your password must be between 8 and 72 characters." };
  }
  if (password !== confirmation) return { error: "The passwords do not match." };

  let emailRedirectTo: string;
  try {
    emailRedirectTo = `${await getRedirectOrigin()}/auth/callback?next=/account`;
  } catch (error) {
    console.error("Authentication callback URL is not configured:", error);
    return { error: "Account email links are not configured. Please contact customer care." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo,
      data: { full_name: fullName }
    }
  });

  if (error) {
    console.error("Supabase sign-up failed:", error.message);
    return { error: "We could not create the account. Check your details and try again." };
  }

  if (data.session && data.user) {
    try {
      await getOrCreateProfile(supabase, data.user, fullName);
    } catch (profileError) {
      console.error("Could not create the new customer's profile:", profileError);
      redirect("/account?auth=profile-error");
    }
    redirect("/account");
  }

  redirect("/account?auth=check-email");
}

export async function requestPasswordResetAction(
  _previousState: AccountActionState,
  formData: FormData
): Promise<AccountActionState> {
  const email = readText(formData, "email").toLowerCase();
  if (!validEmail(email)) return { error: "Enter a valid email address." };

  return sendPasswordResetLink(email);
}

export async function requestOwnPasswordResetAction(
  _previousState: AccountActionState,
  _formData: FormData
): Promise<AccountActionState> {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user?.email) {
    return { error: "Your session has expired. Sign in again before changing account security." };
  }

  return sendPasswordResetLink(user.email.toLowerCase());
}

async function sendPasswordResetLink(email: string): Promise<AccountActionState> {
  let redirectTo: string;
  try {
    redirectTo = `${await getRedirectOrigin()}/auth/callback?next=/account/reset-password`;
  } catch (error) {
    console.error("Password reset callback URL is not configured:", error);
    return { error: "Password reset email links are not configured. Please contact customer care." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) {
    console.error("Supabase password reset request failed:", error.message);
    return { error: "We could not send a reset email right now. Please try again later." };
  }

  return { message: "If an account exists for that email, a password reset link will be sent." };
}

export async function updatePasswordAction(
  _previousState: AccountActionState,
  formData: FormData
): Promise<AccountActionState> {
  const password = readPassword(formData, "password");
  const confirmation = readPassword(formData, "password_confirmation");
  if (password.length < 8 || password.length > 72) {
    return { error: "Your password must be between 8 and 72 characters." };
  }
  if (password !== confirmation) return { error: "The passwords do not match." };

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return { error: "This password reset link is invalid or has expired. Request a new one." };

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    console.error("Supabase password update failed:", error.message);
    return { error: "We could not update your password. Request a new reset link and try again." };
  }

  redirect("/account?auth=password-updated");
}

export async function updateProfileAction(
  _previousState: AccountActionState,
  formData: FormData
): Promise<AccountActionState> {
  const fullName = readText(formData, "full_name");
  const phone = readText(formData, "phone");
  if (fullName.length < 2 || fullName.length > 100) {
    return { error: "Enter a name between 2 and 100 characters." };
  }
  if (phone.length > 30) return { error: "Phone number must be 30 characters or fewer." };

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return { error: "Your session has expired. Sign in again to update your profile." };

  const { data: existing, error: readError } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (readError) {
    console.error("Could not read the customer's profile:", readError.message);
    return { error: "We could not load your profile. Please try again." };
  }

  const profileValues = { full_name: fullName, phone: phone || null };
  const result = existing
    ? await supabase.from("profiles").update(profileValues).eq("id", user.id).select("id").single()
    : await supabase.from("profiles").insert({ id: user.id, ...profileValues }).select("id").single();
  if (result.error) {
    console.error("Could not save the customer's profile:", result.error.message);
    return { error: "We could not save your profile. Please try again." };
  }

  return { message: "Your profile has been updated." };
}

export async function signOutAction() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error("Supabase sign-out failed:", error.message);
    redirect("/account?auth=sign-out-error");
  }
  redirect("/account?auth=signed-out");
}
