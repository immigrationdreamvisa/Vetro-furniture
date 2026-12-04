import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Vetro Furniture',
  loading = 'lazy',
  objectPosition,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE6DB] via-[#E4DACB] to-[#D8CBB8] text-[#30251F]/70 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 80 48"
          className="w-16 h-10 mb-3 text-[#777B62]/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M8 22 H72" />
          <path d="M16 22 V40" />
          <path d="M64 22 V40" />
          <path d="M24 14 H56" strokeOpacity="0.5" />
        </svg>
        <span className="font-serif text-lg tracking-wide text-[#30251F]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={objectPosition ? { objectPosition } : undefined}
      className={className}
    />
  );
}
