import type { Metadata } from "next";
import StaticPage from "@/components/ui/StaticPage";

export const metadata: Metadata = {
  title: "Our Story | Faux Plants & Home Décor in Ghana",
  description:
    "How Leafy Interior brings artificial plants, flower pots and figurine décor to homes and offices in Ghana.",
  alternates: { canonical: "/our-story" },
};

export default function OurStoryPage() {
  return (
    <StaticPage title="Our Story">
      <p>
        Leafy Interior started with a simple frustration: beautiful greenery that never survives
        Accra&apos;s heat, dust, or a busy schedule. We wanted the calm, styled feeling of a
        plant-filled room without the upkeep.
      </p>
      <p>
        Today we curate faux plants, flower pots, and figurine decor for homes and offices across
        Ghana — pieces that look and feel real, arranged the way an interior stylist would, and
        delivered right to your door.
      </p>
      <p>
        Every product in our catalogue is chosen for how convincing it looks up close, not just in
        photos. No watering, no dying leaves, no stress — just a room that feels alive.
      </p>
    </StaticPage>
  );
}
