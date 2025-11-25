import { useState } from 'react';

interface ImageOptimizedProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
}

export function ImageOptimized({
  src,
  alt,
  className = '',
  loading = 'lazy',
  width,
  height
}: ImageOptimizedProps) {
  const [imageSrc, setImageSrc] = useState(src);
  const [isError, setIsError] = useState(false);

  const handleError = () => {
    if (!isError) {
      setIsError(true);
      setImageSrc(src);
    }
  };

  const getWebPVersion = (originalSrc: string) => {
    if (originalSrc.startsWith('http')) {
      return originalSrc;
    }

    const parts = originalSrc.split('.');
    if (parts.length > 1) {
      parts[parts.length - 1] = 'webp';
      return parts.join('.');
    }
    return originalSrc;
  };

  const webpSrc = getWebPVersion(src);

  return (
    <picture>
      {webpSrc !== src && !isError && (
        <source srcSet={webpSrc} type="image/webp" />
      )}
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        loading={loading}
        onError={handleError}
        width={width}
        height={height}
        decoding="async"
      />
    </picture>
  );
}
