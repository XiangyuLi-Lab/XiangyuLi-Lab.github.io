import type { ComponentType, CSSProperties } from "react";

export interface GalleryItem {
  image: string;
  text?: string;
  description?: string;
  alt?: string;
}

interface CircularGalleryProps {
  items: GalleryItem[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  scrollEase?: number;
  itemSize?: number;
  itemAspect?: number;
  showTitles?: boolean;
  font?: string;
  dpr?: number;
  style?: CSSProperties;
  onUnavailable?: () => void;
  "aria-label"?: string;
}

declare const CircularGallery: ComponentType<CircularGalleryProps>;
export default CircularGallery;
