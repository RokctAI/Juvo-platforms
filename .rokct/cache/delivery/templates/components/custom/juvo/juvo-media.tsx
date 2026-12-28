"use client";

/*
 * Copyright (c) 2026 ROKCT INTELLIGENCE (PTY) LTD
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

// One tour picture inside a device frame (delivery_sdk 1.2.0). The picture
// is a file the build made in a few widths (juvo-tour.ts), and the browser
// takes the one that fits the frame, so a 1080 x 1920 tour PNG reaches a
// phone frame as a small WebP. Next's image optimizer is left out on
// purpose (1.7.0): it resized each picture on the live server and kept the
// memory it needed for that. When a picture is missing, the <img> is
// dropped and the frame keeps its screen-coloured face instead of a
// broken-image glyph.

import { useState } from "react";

/** A tour picture, resolved against today's guide. */
export interface JuvoImage {
  src: string;
  /** The same picture in every width the build made. */
  srcSet: string;
  width: number;
  height: number;
  alt: string;
}

export function JuvoImg({
  img,
  sizes,
  preload = false,
  className,
}: {
  img: JuvoImage;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="jv-missing" role="img" aria-label={img.alt} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.src}
      srcSet={img.srcSet}
      width={img.width}
      height={img.height}
      alt={img.alt}
      sizes={sizes}
      loading={preload ? "eager" : "lazy"}
      fetchPriority={preload ? "high" : undefined}
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
