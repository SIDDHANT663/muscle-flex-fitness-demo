import React, { useEffect, useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
  caption?: string;
}

/**
 * Editorial image container with genuine-state ivory-to-charcoal skeleton shimmer.
 * Checks img.complete on mount so cached images render immediately with zero skeleton flash.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  priority = false,
  caption,
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#232323] via-[#171717] to-[#111111] border border-[#343434] h-full w-full ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <BrandLogo size="md" className="mb-3 opacity-85" />
        <p className="text-xs tracking-wide text-[#A6A19A] px-6 text-center max-w-xs">
          {caption || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#1D1D1D] ${containerClassName}`}>
      {/* Ivory-to-charcoal skeleton only while the image is genuinely decoding */}
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 skeleton-shimmer"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
};
