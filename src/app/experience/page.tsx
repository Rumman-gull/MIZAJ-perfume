import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = {
  title: "The Mizaj Experience — A Story in Scent",
  description: "An immersive visual story through the layers and character of Mizaj fragrance."
};

export default function ExperienceRoute() {
  return <ExperiencePage />;
}
