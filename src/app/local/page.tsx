import type { Metadata } from "next";
import PagePlaceholder from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Local",
  description:
    "Who we buy from, the Surfrider Ocean Friendly Restaurant certification, and how Burger Bench gives back in North County.",
};

export default function LocalPage() {
  return (
    <PagePlaceholder
      eyebrow="North County, specifically"
      title="Who we work with"
      intro="Our suppliers, our brewery partners, the Surfrider certification and where the fundraiser money goes."
      phase="Phase 4"
    />
  );
}
