import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo2.png"
      alt="Studiora"
      width={12075}
      height={3122}
      priority
      className={`h-9 w-auto ${className}`}
    />
  );
}
