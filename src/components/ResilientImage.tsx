import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161920] via-[#101216] to-[#0A0B0D] text-zinc-400 p-6 ${className}`}
      >
        <Dumbbell className="w-8 h-8 text-[#F97316]/80 mb-3" strokeWidth={1.5} />
        <span className="text-sm font-medium text-zinc-200 text-center">{fallbackTitle}</span>
        <span className="text-xs text-zinc-500 mt-1 text-center">FitCore Studio · Azamgarh</span>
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
