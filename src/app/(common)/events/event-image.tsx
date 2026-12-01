import ExportedImage from "next-image-export-optimizer";
import { CSSProperties } from "react";
import { ImageFit } from "@/data/events";

export interface EventImageProps {
  src: string;
  alt: string;
  /** "cover" crops to fill the frame; "contain" shows the whole image over a blurred, cropped copy of itself. */
  fit?: ImageFit;
  sizes?: string;
  preload?: boolean;
  /** Extra CSS filter applied to the image (e.g. a dimmed banner). */
  filter?: string;
}

/** Fills a positioned parent (e.g. a Box with position="relative" and an aspect ratio). */
export default function EventImage({ src, alt, fit = "cover", sizes, preload, filter }: EventImageProps) {
  const style: CSSProperties = { objectFit: fit, filter };
  if (fit === "cover") {
    return <ExportedImage src={src} alt={alt} fill={true} sizes={sizes} preload={preload} style={style} />;
  }
  return (
    <>
      <ExportedImage
        src={src}
        alt=""
        aria-hidden={true}
        fill={true}
        sizes={sizes}
        preload={preload}
        // Scale up so the blurred edges don't show a light fringe around the frame.
        style={{ objectFit: "cover", filter: `blur(16px) brightness(0.85)${filter ? ` ${filter}` : ""}`, transform: "scale(1.15)" }}
      />
      <ExportedImage src={src} alt={alt} fill={true} sizes={sizes} preload={preload} style={style} />
    </>
  );
}
