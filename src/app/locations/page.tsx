import type { Metadata } from "next";
import PagePlaceholder from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Burger Bench in Historic Escondido (237 E Grand Ave) and Vista Village (230 Main St). Hours, parking and ordering.",
};

export default function LocationsPage() {
  return (
    <PagePlaceholder
      eyebrow="Two blocks, two rooms"
      title="Escondido and Vista"
      intro="Hours, parking, phone numbers and directions for both locations."
      phase="Phase 4"
    />
  );
}
