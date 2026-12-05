'use client';

import { useState } from 'react';

const SAFE_FALLBACK_IMAGE = '/images/panoramic-looms.jpg';

export default function WireImage({
  src,
  fallbackSrc = SAFE_FALLBACK_IMAGE,
  alt,
  className,
  hideOnError = false,
  href,
  wrapperClassName,
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  hideOnError?: boolean;
  href?: string;
  wrapperClassName?: string;
}) {
  const [imgSrc, setImgSrc] = useState(src || (hideOnError ? '' : fallbackSrc));
  const [hidden, setHidden] = useState(!src && hideOnError);

  if (hidden || !imgSrc) return null;

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => {
        if (hideOnError) {
          setHidden(true);
          return;
        }
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        } else if (imgSrc !== SAFE_FALLBACK_IMAGE) {
          setImgSrc(SAFE_FALLBACK_IMAGE);
        }
      }}
    />
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={wrapperClassName}>
        {img}
      </a>
    );
  }

  return img;
}
