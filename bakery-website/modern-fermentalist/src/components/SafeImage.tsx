import { useState } from 'react';
import { Wheat } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${aspectClass} flex flex-col items-center justify-center bg-[#EFE7DA] text-[#5C473B] px-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wheat className="w-7 h-7 mb-2 text-[#B45B3E]" strokeWidth={1.5} />
        <span className="font-serif text-sm text-[#2A1E17]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} overflow-hidden bg-[#EFE7DA] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out"
      />
    </div>
  );
}
