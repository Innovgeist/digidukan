import { useId } from "react";

export function RajLogo({ className = "h-14 w-14" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${id}-bg)`} />
      <path d="M17 9.5c-1.6 1.6 1.6 3.2 0 4.8M24 7.5c-1.6 1.6 1.6 3.2 0 4.8M31 9.5c-1.6 1.6 1.6 3.2 0 4.8" stroke="#bfdbfe" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <text x="24" y="31" textAnchor="middle" fontSize="19" fontWeight="800" fill="#ffffff" fontFamily="Georgia, ui-serif, serif">
        R
      </text>
      <rect x="9.5" y="32" width="29" height="2.6" rx="1.3" fill="#ffffff" />
      <path d="M12 34.6h24c-.6 4.6-5.4 7.4-12 7.4s-11.4-2.8-12-7.4Z" fill="#ffffff" />
      <path d="M17 38h14" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}
