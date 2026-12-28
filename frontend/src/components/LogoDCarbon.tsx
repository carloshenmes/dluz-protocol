import Image from "next/image";

export function LogoDCarbon({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/dcarbon-icon.png"
      alt="dCARBON"
      width={size}
      height={size}
      className="shrink-0"
    />
  );
}











