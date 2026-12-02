import Image from "next/image";

/**
 * Their own logo file (texted by Pastor Heggie, 2026-12-02): "The StoreHouse"
 * in a cream italic didone with "OXFORD, NC" letter-spaced underneath, on a
 * transparent background. Trimmed to its edges in public/logo.png (1600×512).
 * It is cream, so it only goes on the navy/night backgrounds.
 */
const heights = {
  sm: "h-11",
  md: "h-14",
  lg: "h-20",
  xl: "h-24 sm:h-36 lg:h-40",
};

export default function Wordmark({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  return (
    <Image
      src="/logo.png"
      alt="The StoreHouse, Oxford, NC"
      width={1600}
      height={512}
      priority={size === "xl" || size === "sm"}
      sizes="(min-width: 1024px) 520px, 320px"
      className={`block w-auto max-w-full ${heights[size]} ${className}`}
    />
  );
}
