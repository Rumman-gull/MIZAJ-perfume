import AccountExperience from "@/components/AccountExperience";
import { createClient } from "@/lib/supabase/server";
import { getOrCreateProfile } from "@/lib/supabase/profiles";
import { getActiveProducts } from "@/lib/supabase/queries/catalogue";
import type { PerfumeProduct } from "@/types/product";

export default async function AccountPage({
  searchParams
}: {
  searchParams: Promise<{ auth?: string }>;
}) {
  const [{ auth }, supabase] = await Promise.all([searchParams, createClient()]);
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return <AccountExperience authenticated={false} authNotice={auth} />;
  }

  let profile = null;
  let profileError = false;
  let products: PerfumeProduct[] = [];
  let catalogueError = false;
  try {
    profile = await getOrCreateProfile(supabase, user);
  } catch (error) {
    console.error("Could not retrieve the customer's account profile:", error);
    profileError = true;
  }
  try {
    products = await getActiveProducts();
  } catch (error) {
    console.error("Could not load the customer's wishlist products:", error);
    catalogueError = true;
  }

  return (
    <AccountExperience
      authenticated
      authNotice={auth}
      email={user.email ?? ""}
      profile={profile}
      profileError={profileError}
      products={products}
      catalogueError={catalogueError}
    />
  );
}
