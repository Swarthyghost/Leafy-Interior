import type { Metadata } from "next";
import StaticPage from "@/components/ui/StaticPage";

const FAQS = [
  {
    q: "Are these plants and figurines real?",
    a: "No — everything we sell is faux (artificial). Our plants are made from high-grade materials designed to look and feel like the real thing, with zero watering or sunlight required.",
  },
  {
    q: "How do I place an order?",
    a: "Add items to your cart, fill in your delivery details at checkout, and tap 'Order via WhatsApp'. This opens WhatsApp with your order pre-filled — just hit send and our team takes it from there.",
  },
  {
    q: "Do you deliver outside Accra?",
    a: "Yes, we deliver across Ghana. Delivery fees and timelines outside Accra are confirmed with you directly on WhatsApp after you place your order.",
  },
  {
    q: "Can I pair a plant with a specific pot?",
    a: "Yes. On plants that support it, you'll see an 'Add a flower pot?' option on the product page and in your cart. Choose any pot from our Pots collection and its price is added to your order automatically.",
  },
  {
    q: "What payment methods do you accept?",
    a: "You can pay with MTN MoMo, AT Money, card (through Paystack) or bank transfer. Once you send your order on WhatsApp, our team confirms it and shares the payment details with you. We also accept payment on delivery, by Mobile Money only. We do not accept cash on delivery.",
  },
];

export const metadata: Metadata = {
  title: "FAQ: Artificial Plants & Delivery | Leafy Interior Ghana",
  description:
    "Answers about our artificial plants, flower pots, ordering on WhatsApp, payment and delivery in Ghana.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <StaticPage title="Frequently Asked Questions">
      {FAQS.map((item) => (
        <div key={item.q}>
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </div>
      ))}
    </StaticPage>
  );
}
