import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackLabel?: string;
}

export function ResponsiveImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClassName = 'aspect-[4/3]',
  fallbackLabel,
}: ResponsiveImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-teal-800 p-6 text-center text-white`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="mb-3 h-8 w-8 text-teal-100" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-white">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`${aspectClassName} overflow-hidden bg-slate-100`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
