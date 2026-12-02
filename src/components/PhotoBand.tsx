import Image from "next/image";

/** A full-width photo between the page head and the first section. */
export default function PhotoBand({
  src,
  alt,
  width,
  height,
  position = "center",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
}) {
  return (
    <div className="border-b border-navyline/50">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-[16rem] w-full object-cover sm:h-[24rem] lg:h-[30rem]"
        style={{ objectPosition: position }}
        sizes="100vw"
        priority
      />
    </div>
  );
}
