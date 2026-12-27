import HomeExperience from "@/components/HomeExperience";
import type { Metadata } from "next";
import { getFeaturedProducts, getActiveCollections } from "@/lib/supabase/queries/catalogue";

export const metadata: Metadata = {
  title: "Mizaj Perfume — Shop Your Signature Scent",
  description: "Explore the Mizaj fragrance collection, discover scent families, and find a fragrance that feels personal."
};

export default async function HomePage() {
  const [featuredProducts, collections] = await Promise.all([
    getFeaturedProducts(3),
    getActiveCollections()
  ]);
  return <HomeExperience featuredProducts={featuredProducts} collections={collections} />;
}
