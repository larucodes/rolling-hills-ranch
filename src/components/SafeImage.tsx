import { useState } from 'react';
import { Trees } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1E352B] via-[#2B4A3C] to-[#3B5B46] text-[#EFECE4] p-6 text-center ${className}`}
      >
        <Trees className="w-8 h-8 mb-3 opacity-80" strokeWidth={1.5} />
        <span className="font-serif text-lg tracking-tight">
          {fallbackTitle ?? 'Rolling Hills Ranch'}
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
