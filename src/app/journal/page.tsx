import type { Metadata } from "next";
import JournalIndex from "@/components/JournalIndex";

export const metadata: Metadata = {
  title: "The Mizaj Journal — Stories on Fragrance",
  description: "Explore fragrance notes, scent families, and the art of choosing a personal fragrance."
};

export default function JournalPage() {
  return <JournalIndex />;
}
