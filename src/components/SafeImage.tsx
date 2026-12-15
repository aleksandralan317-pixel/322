import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  caption,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden bg-[#0B1F3A]/5 border border-slate-200/80 ${aspectClassName} ${className}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] to-[#132E53] p-6 text-center text-white">
            <Building2 className="mb-3 h-8 w-8 text-[#C89B3C]" aria-hidden="true" />
            <span className="text-sm font-medium text-white/90">{alt}</span>
            <span className="mt-1 text-xs text-white/60">НИУ КЭУ им. М. Рыскулбекова</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs leading-relaxed text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
