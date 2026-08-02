import Hero from "@/components/home/Hero";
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
      {/* The credential strip lives inside <Hero /> — it is the char panel's
          foot, and the two have to stay flush. */}
      <Hero />
      <SignatureBurgers />
      <TapTeaser />
      <LocalStory />
      <OrderCTA />
    </>
  );
}
