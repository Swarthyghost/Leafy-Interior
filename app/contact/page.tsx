import type { Metadata } from "next";
import StaticPage from "@/components/ui/StaticPage";
import { STORE_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Leafy Interior Ghana | Order on WhatsApp",
  description:
    "Contact Leafy Interior in Accra to order artificial plants, flower pots, figurines and ornaments on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <StaticPage title="Contact Us">
      <p>Have a question about a product, an order, or a custom request? Reach us directly:</p>
      <div className="glass p-6 !text-text space-y-3">
        <p>
          <span className="text-sub">WhatsApp:</span>{" "}
          <a
            href={`https://wa.me/${STORE_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lime hover:underline"
          >
            +{STORE_WHATSAPP_NUMBER}
          </a>
        </p>
        <p>
          <span className="text-sub">Email:</span>{" "}
          <a href="mailto:therahgrouphq@gmail.com" className="text-lime hover:underline">
            therahgrouphq@gmail.com
          </a>
        </p>
        <p>
          <span className="text-sub">Location:</span> Accra, Ghana
        </p>
      </div>
    </StaticPage>
  );
}
