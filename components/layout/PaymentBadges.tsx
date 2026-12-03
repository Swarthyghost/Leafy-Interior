import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";

const METHODS = [
  { label: "MTN MoMo", logo: "/images/payments/mtn-momo.png" },
  { label: "AT Money", logo: "/images/payments/at-money.png" },
  { label: "Cards / Paystack", logo: "/images/payments/cards.png" },
  { label: "Bank Transfer", logo: null },
];

export default function PaymentBadges() {
  return (
    <section aria-labelledby="payments-heading" className="mb-10">
      <FadeIn y={12}>
        <h2 id="payments-heading" className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-sub mb-2">
          Secure Payments
        </h2>
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#828C74] mb-4">Cards, MoMo &amp; Bank Transfer</p>

        <ul className="flex flex-col gap-3 w-full sm:max-w-[280px]">
          {METHODS.map((m) => (
            <li key={m.label} className="glass !rounded-2xl flex items-center gap-4 p-2.5">
              {m.logo ? (
                <span className="w-14 h-10 rounded-lg bg-white overflow-hidden flex items-center justify-center shrink-0">
                  <Image src={m.logo} alt="" width={104} height={64} className="w-full h-auto" />
                </span>
              ) : (
                <span className="w-14 h-10 rounded-lg bg-lime/10 text-lime flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 9.5 12 4l9 5.5H3ZM6 13v5M10 13v5M14 13v5M18 13v5M3 21h18" />
                  </svg>
                </span>
              )}
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-sub">{m.label}</span>
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}
