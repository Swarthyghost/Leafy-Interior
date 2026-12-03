import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 font-extrabold text-lg text-text ${className}`}>
      <Image src="/images/logo.png" alt="" width={52} height={52} className="shrink-0" loading="eager" />
      Leafy Interior
    </Link>
  );
}
