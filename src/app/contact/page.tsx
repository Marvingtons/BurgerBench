import type { Metadata } from "next";
import PagePlaceholder from "@/components/shared/PagePlaceholder";

export const metadata: Metadata = {
  title: "Contact",
  description: "Phone, address and hours for Burger Bench in Escondido and Vista.",
};

export default function ContactPage() {
  return (
    <PagePlaceholder
      eyebrow="Get in touch"
      title="Call, or just come in"
      intro="Phone numbers, addresses and hours for both locations — plus where to send anything that needs a reply."
      phase="Phase 4"
    />
  );
}
