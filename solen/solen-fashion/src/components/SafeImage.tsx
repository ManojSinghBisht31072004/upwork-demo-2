import { useState } from 'react';
import { BrandMonogram } from './BrandMark';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE8DF] via-[#E4DDD1] to-[#D8CFC0] text-[#1C1B19] p-6 text-center"
      >
        <BrandMonogram className="w-10 h-10 mb-3 opacity-60" />
        <span className="text-xs tracking-[0.18em] uppercase text-[#8C8275] max-w-[18ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
