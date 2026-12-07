import React from 'react';

interface BukafotoLogoMarkProps {
  className?: string;
}

/** Theme-reactive Obsidian Viewfinder & Aperture emblem for Bukafoto headers. */
export default function BukafotoLogoMark({
  className = 'w-7 h-7',
}: BukafotoLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0 drop-shadow-[0_0_10px_rgb(var(--accent-400)/0.45)]`}
    >
      <rect
        x="3"
        y="3"
        width="90"
        height="90"
        rx="22"
        fill="#060D1A"
        stroke="rgb(var(--accent-400))"
        strokeOpacity="0.65"
        strokeWidth="3.5"
      />
      <path
        d="M18 31V21C18 19.343 19.343 18 21 18H31"
        stroke="rgb(var(--accent-400))"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M65 18H75C76.657 18 78 19.343 78 21V31"
        stroke="rgb(var(--accent-400))"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M78 65V75C78 76.657 76.657 78 75 78H65"
        stroke="rgb(var(--accent-400))"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 78H21C19.343 78 18 76.657 18 75V65"
        stroke="rgb(var(--accent-400))"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="48" r="20" stroke="#F8FAFC" strokeWidth="6" />
      <circle cx="48" cy="48" r="10.5" fill="rgb(var(--accent-400))" />
      <circle cx="52.5" cy="43.5" r="3.4" fill="#FFFFFF" />
    </svg>
  );
}
