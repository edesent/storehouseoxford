/**
 * Their logo, redrawn in type rather than re-used as a flat PNG.
 *
 * Their file (Remnant (Instagram Story).png) is "The" sitting on top of
 * "StoreHouse" in a high-contrast italic didone, with "OXFORD, NC" letter-spaced
 * underneath in a light sans. Playfair Display Italic is the nearest free match
 * for the serif; the sub-line is PT Sans, the sans their own site already uses.
 */
export default function Wordmark({
  size = "md",
  place = true,
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  place?: boolean;
  className?: string;
}) {
  const scale = {
    sm: { the: "text-[0.72rem]", main: "text-[1.35rem]", sub: "text-[0.44rem]", indent: "pl-[0.9rem]" },
    md: { the: "text-base", main: "text-3xl", sub: "text-[0.55rem]", indent: "pl-5" },
    lg: { the: "text-2xl", main: "text-5xl", sub: "text-[0.7rem]", indent: "pl-8" },
    xl: { the: "text-3xl sm:text-5xl", main: "text-6xl sm:text-8xl", sub: "text-[0.7rem] sm:text-[0.95rem]", indent: "pl-10 sm:pl-16" },
  }[size];

  return (
    <span className={`inline-block leading-none ${className}`}>
      <span className={`wordmark block ${scale.the} ${scale.indent}`}>The</span>
      <span className={`wordmark block ${scale.main}`}>StoreHouse</span>
      {place && (
        <span
          className={`block ${scale.sub} ${scale.indent} pt-[0.35em] font-sans uppercase`}
          style={{ letterSpacing: "0.5em" }}
        >
          Oxford, NC
        </span>
      )}
    </span>
  );
}
