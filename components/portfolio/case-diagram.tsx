import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import type { ReactNode } from "react";

/* Where the exported drawings live, under `public/`. The design sources are
   the `.excalidraw` files in `design/portfolio/`. */
const DIR = "/images/portfolio";

type Image = { src: string; width: number; height: number };

/* Read at build time, so a missing file only means "not drawn yet" and the
   browser gets intrinsic dimensions to reserve space with. */
function findImage(src: string): Image | undefined {
  try {
    const file = path.join(process.cwd(), "public", src);
    const { width, height } = imageSize(fs.readFileSync(file));
    if (!width || !height) return undefined;
    return { src, width, height };
  } catch {
    return undefined;
  }
}

/**
 * A case's drawing: `<slug>.svg`, plus `<slug>-dark.svg` for the dark theme
 * when there is one. The theme is an attribute on <html>, not the OS setting,
 * so a `<picture>` media query would ignore the toggle; both images are
 * rendered and CSS shows the one that matches. Until the light file exists,
 * the fallback renders in its place.
 */
export function CaseDiagram({
  slug,
  alt,
  fallback,
}: {
  slug: string;
  alt: string;
  fallback: ReactNode;
}) {
  const light = findImage(`${DIR}/${slug}.svg`);
  const dark = findImage(`${DIR}/${slug}-dark.svg`);

  if (!light) return fallback;

  return (
    <figure className="mt-3">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer */}
      <img
        src={light.src}
        width={light.width}
        height={light.height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-auto w-full ${dark ? "dark:hidden" : "rounded-md"}`}
      />
      {dark ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer
        <img
          src={dark.src}
          width={dark.width}
          height={dark.height}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="hidden h-auto w-full dark:block"
        />
      ) : null}
    </figure>
  );
}
