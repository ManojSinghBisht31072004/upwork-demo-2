import { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#172D23] via-[#243D30] to-[#0F1F18] p-6 text-center text-[#F1EBDD] ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#B89A62]"
        >
          <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" />
          <path d="M22 44C29 35 29 29 22 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="20" x2="22" y2="44" stroke="currentColor" strokeWidth="1.2" />
          <line x1="18" y1="32" x2="46" y2="32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M41 28L46.5 32L41 36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-serif text-lg tracking-wide text-[#F1EBDD]/90">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
