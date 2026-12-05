import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#E7E0D5] via-[#F6F4EF] to-[#D8CFC2] flex flex-col items-center justify-center p-6 text-center text-[#242421]/70"
      >
        <Layers className="w-7 h-7 mb-2 text-[#A58B68]" strokeWidth={1.3} />
        <span className="text-xs tracking-wider uppercase font-medium">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
