export function PhoneFrame({
  children,
  className = "",
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative rounded-[2.6rem] bg-[#0b1220] p-[9px] shadow-[0_40px_80px_-24px_rgba(11,27,58,0.45),0_0_0_1px_rgba(255,255,255,0.06)_inset] ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div className="absolute left-1/2 top-[15px] z-20 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-[#0b1220]" aria-hidden="true" />
      <div className="relative h-full overflow-hidden rounded-[2.05rem] bg-paper">{children}</div>
    </div>
  );
}
