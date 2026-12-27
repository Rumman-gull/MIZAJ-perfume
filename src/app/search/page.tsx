import SearchCatalog from "@/components/SearchCatalog";
import { getActiveProducts } from "@/lib/supabase/queries/catalogue";

export default async function SearchPage() {
  const products = await getActiveProducts();
  return <SearchCatalog products={products} />;
}
