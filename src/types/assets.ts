import type { ImageProps } from "next/image";
import type { ComponentType } from "react";

/** A component that renders one of the assets exported from `@/components/common/asset`. */
export type AssetComponent = ComponentType<ImageAssetProps>;

export interface ImageAssetProps extends Omit<ImageProps, "src" | "fill" | "alt"> {
  /** Renders the filled variant when true, the outline variant when false. */
  fill?: boolean;
  /** Accessible label, defaults to the asset name. */
  alt?: string;
}

export interface AssetImageProps extends ImageAssetProps {
  src: string;
}

export type IconProps = ImageAssetProps;
