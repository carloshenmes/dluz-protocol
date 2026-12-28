import Image from "next/image";

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/dluz-logo-oficial-v2.png"
      alt="dLuz"
      width={size}
      height={size}
      priority
    />
  );
}











