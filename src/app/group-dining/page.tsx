import type { Metadata } from "next";
import PagePlaceholder from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Group Dining",
  description:
    "Team dinners, birthdays, rehearsal dinners and fundraiser nights at Burger Bench in Escondido and Vista.",
};

export default function GroupDiningPage() {
  return (
    <PagePlaceholder
      eyebrow="Big tables welcome"
      title="Feeding a whole group"
      intro="Team dinners, birthdays, fundraiser nights. Tell us the date and the headcount and we'll take it from there."
      phase="Phase 4"
    />
  );
}
