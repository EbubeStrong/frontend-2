import Image from "next/image";
import type { AssetImageProps } from "@/types/assets";

export const assetSrc = (folder: string, file: string) => `/${folder}/${file}`;

/** next/image wrapper that avoids the `fill` + `width`/`height` conflict. */
export function AssetImage({
  src,
  alt = "image",
  fill,
  width,
  height,
  ...props
}: AssetImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      {...(fill ? { fill } : { width, height })}
      {...props}
    />
  );
}
