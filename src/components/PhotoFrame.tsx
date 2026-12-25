import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  onClick?: () => void;
}

export function PhotoFrame({
  src,
  alt,
  objectPosition = '50% 25%',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  onClick,
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);

  const content = hasError ? (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F2F0EC] px-6 text-center text-[#6E6C67]">
      <ImageIcon className="h-6 w-6 stroke-[1.25] text-[#9A9791]" aria-hidden="true" />
      <p className="max-w-[220px] font-serif text-sm italic text-[#6E6C67]">{alt}</p>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Ampliar foto: ${alt}`}
        className={`group relative block w-full overflow-hidden bg-[#F2F0EC] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${className}`}
      >
        {content}
      </button>
    );
  }

  return <div className={`relative overflow-hidden bg-[#F2F0EC] ${className}`}>{content}</div>;
}
