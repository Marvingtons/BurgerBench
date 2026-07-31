import Hero from "@/components/home/Hero";
import AwardBanner from "@/components/home/AwardBanner";
import SignatureBurgers from "@/components/home/SignatureBurgers";
import TapTeaser from "@/components/home/TapTeaser";
import LocalStory from "@/components/home/LocalStory";
import OrderCTA from "@/components/home/OrderCTA";
import JsonLd from "@/components/shared/JsonLd";
import { allRestaurantSchemas } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={allRestaurantSchemas()} />
      <Hero />
      <AwardBanner />
      <SignatureBurgers />
      <TapTeaser />
      <LocalStory />
      <OrderCTA />
    </>
  );
}
