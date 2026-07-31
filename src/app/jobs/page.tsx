import type { Metadata } from "next";
import PagePlaceholder from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Line cooks, counter and bar roles at Burger Bench in Escondido and Vista.",
};

export default function JobsPage() {
  return (
    <PagePlaceholder
      eyebrow="Work here"
      title="We're usually hiring"
      intro="Kitchen, counter and bar, at both locations. No experience required for front of house."
      phase="Phase 4"
    />
  );
}
