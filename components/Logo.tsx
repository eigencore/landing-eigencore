import Image from "next/image";

// Horizontal logo SVGs are 846 × 286.5 (the wordmark is an embedded image).
const RATIO = 846 / 286.5;

type Props = {
  tone?: "ink" | "inverse";
  height: number;
  priority?: boolean;
};

export function Logo({ tone = "ink", height, priority }: Props) {
  return (
    <Image
      src={tone === "ink" ? "/brand/3.svg" : "/brand/4.svg"}
      alt="EigenCore"
      width={Math.round(height * RATIO)}
      height={height}
      priority={priority}
    />
  );
}
