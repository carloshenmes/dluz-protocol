import Image from "next/image";

export function LogoDEnergy({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/denergy-icon.png"
      alt="dENERGY"
      width={size}
      height={size}
      className="shrink-0"
    />
  );
}











