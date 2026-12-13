'use client';

import React, { useState } from 'react';

interface ProgressivePhotoImgProps {
  photoId: string;
  src: string;
  alt: string;
  priority?: boolean;
  uniform?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function ProgressivePhotoImg({
  photoId,
  src,
  alt,
  priority = false,
  uniform = false,
  className = '',
  onClick,
}: ProgressivePhotoImgProps) {
  const [loaded, setLoaded] = useState(false);

  function handleError(e: React.SyntheticEvent<HTMLImageElement>) {
    const target = e.currentTarget;
    if (!target.dataset.fallback) {
      target.dataset.fallback = '1';
      target.src = `https://drive.google.com/thumbnail?id=${photoId}&sz=w500`;
    } else if (target.dataset.fallback === '1') {
      target.dataset.fallback = '2';
      target.src = `https://lh3.googleusercontent.com/d/${photoId}=w640`;
    }
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#0B101B] ${
        uniform ? 'h-full' : loaded ? '' : 'min-h-[210px]'
      }`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-cyan-400/[0.08] to-white/[0.02] animate-pulse"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        onClick={onClick}
        className={`transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
