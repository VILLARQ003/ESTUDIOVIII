import { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchitecturalImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-[#E7E4DC] text-[#5A5852] p-8 text-center"
      >
        <Building2 className="w-8 h-8 stroke-[1.25] mb-3 text-[#161615]/50" aria-hidden="true" />
        <span className="font-serif text-xl text-[#161615]">{fallbackTitle}</span>
        <span className="font-mono text-xs text-[#5A5852] mt-1">Monterrey, N.L.</span>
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
