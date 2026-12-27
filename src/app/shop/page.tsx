import ShopCatalog from "@/components/ShopCatalog";
import { getActiveProducts } from "@/lib/supabase/queries/catalogue";

export default async function ShopPage() {
  const products = await getActiveProducts();
  return <ShopCatalog products={products} />;
}
