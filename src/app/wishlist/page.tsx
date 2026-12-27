import WishlistExperience from "@/components/WishlistExperience";
import { getActiveProducts } from "@/lib/supabase/queries/catalogue";

export default async function WishlistPage() {
  const products = await getActiveProducts();
  return <WishlistExperience products={products} />;
}
