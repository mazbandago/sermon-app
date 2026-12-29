import { useEffect, useState } from 'react';

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avater({ name, src, className = 'h-9 w-9 rounded-full' }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  if (!src || imgFailed) {
    return (
      <div
        aria-label={name}
        className={`flex shrink-0 items-center justify-center bg-emerald-100 text-xs font-semibold text-emerald-800 ${className}`}
      >
        {getInitials(name) || '?'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name || 'Speaker'}
      loading="lazy"
      onError={() => setImgFailed(true)}
      className={`shrink-0 object-cover ${className}`}
    />
  );
}