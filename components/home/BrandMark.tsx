export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#2563EB" />
      <rect x="9" y="8.5" width="22" height="2.4" rx="1.2" fill="#fff" />
      <path
        d="M8 12.5h24l2 5.2c0 1.7-1.4 3-3.1 3-1.5 0-2.8-1.1-3-2.6-.2 1.5-1.5 2.6-3 2.6s-2.8-1.1-3-2.6c-.2 1.5-1.5 2.6-3 2.6s-2.8-1.1-3-2.6c-.2 1.5-1.5 2.6-3 2.6-1.7 0-3.1-1.3-3.1-3l2.2-5.2Z"
        fill="#fff"
      />
      <rect x="10" y="22" width="2.6" height="10.5" rx="1" fill="#fff" />
      <rect x="27.4" y="22" width="2.6" height="10.5" rx="1" fill="#fff" />
      <g fill="#fff">
        <path d="M15 23h4v4h-4zM21 23h4v4h-4zM15 29h4v3.5h-4z" fillOpacity="0.95" />
        <rect x="21.2" y="29" width="1.6" height="1.6" />
        <rect x="23.4" y="31" width="1.6" height="1.6" />
      </g>
      <g fill="#2563EB">
        <rect x="16.3" y="24.3" width="1.4" height="1.4" />
        <rect x="22.3" y="24.3" width="1.4" height="1.4" />
        <rect x="16.3" y="30.2" width="1.4" height="1.1" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[19px] font-semibold tracking-[-0.02em] text-ink ${className}`}>
      Digi<span className="text-blue-600">Dukan</span>
    </span>
  );
}
