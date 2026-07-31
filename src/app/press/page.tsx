import type { Metadata } from "next";
import PagePlaceholder from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Press & Awards",
  description:
    "Food & Wine and Yelp named Burger Bench one of the Top 100 Family-Friendly Restaurants in America — the only one in San Diego.",
};

export default function PressPage() {
  return (
    <PagePlaceholder
      eyebrow="Press & awards"
      title="What people have written"
      intro="The Food & Wine Top 100, the Nextdoor Neighborhood Favorite, and everything else worth linking to."
      phase="Phase 4"
    />
  );
}
