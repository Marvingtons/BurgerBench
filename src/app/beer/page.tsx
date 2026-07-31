import type { Metadata } from "next";
import PagePlaceholder from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Beer",
  description:
    "Twenty rotating craft taps per location, weighted toward North County breweries. Live boards for Escondido and Vista.",
};

export default function BeerPage() {
  return (
    <PagePlaceholder
      eyebrow="20 taps · always rotating"
      title="The tap board"
      intro="Every handle at both locations, with brewery, style, ABV and where it came from."
      phase="Phase 3"
    />
  );
}
