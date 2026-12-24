import React, { useLayoutEffect, useRef, useState } from 'react';

/**
 * An <img> that holds its place with flat colour until the file decodes.
 *
 * On a slow Indian mobile connection the product photos are the slowest thing
 * on the page, and an unstyled empty box reads as broken. The placeholder
 * reserves the exact final box, so nothing shifts when the image lands.
 *
 * width and height are required: without them the placeholder cannot reserve
 * the right space and the page reflows on load, which is the layout shift
 * this is meant to prevent.
 */
export default function SkeletonImage({
  src,
  alt,
  width,
  height,
  className = '',
  objectPosition,
  // fill: let an ancestor decide the box instead of reserving one from
  // width/height. The product cards crop a square photo into a fixed-height
  // landscape frame, and an aspect-ratio wrapper would undo that crop, which
  // is exactly what stopped object-position from doing anything.
  fill = false,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  // An image restored from cache can finish before React attaches onLoad.
  // Before paint, so a picture already on screen from the prebuilt HTML does
  // not fade out and in again when React takes over.
  useLayoutEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span
      className={`photo${fill ? ' photo--fill' : ''}`}
      style={fill ? undefined : { aspectRatio: `${width} / ${height}` }}
    >
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`${className} photo__img${loaded ? ' is-loaded' : ''}`.trim()}
        style={objectPosition ? { objectPosition } : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        {...rest}
      />
    </span>
  );
}
