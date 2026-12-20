import { useEffect, useState } from 'react';
import { StarMarkIcon } from './Icons';

interface MediaImageProps {
  src?: string;
  alt: string;
  ratio?: 'square' | 'wide' | 'landscape';
  placeholderLabel?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaImage({
  src,
  alt,
  ratio = 'square',
  placeholderLabel = 'NO IMAGE',
  className = '',
  loading = 'lazy',
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showImage = Boolean(src && !hasError);
  const ratioClass = `media-frame--${ratio}`;

  return (
    <div className={`media-frame ${ratioClass} ${className}`.trim()}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          className="media-frame__img"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="media-placeholder" role="img" aria-label={alt}>
          <StarMarkIcon className="media-placeholder__mark" />
          <span className="media-placeholder__label">{placeholderLabel}</span>
        </div>
      )}
    </div>
  );
}
