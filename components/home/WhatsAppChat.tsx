import { CheckCheck, ChevronLeft } from "lucide-react";

function renderWhatsAppText(text: string) {
  return text.split(/(\*[^*\n]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
      <strong key={i} className="font-semibold">
        {part.slice(1, -1)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function WhatsAppChat({
  shopName,
  color,
  message,
  empty,
  time = "9:42",
  compact = false,
  animate = false,
  avatar,
}: {
  shopName: string;
  color: string;
  message: string | null;
  empty?: string;
  time?: string;
  compact?: boolean;
  animate?: boolean;
  avatar?: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#efeae2] text-[#111b21]">
      <div className={`flex items-center gap-2 bg-[#075e54] text-white ${compact ? "px-2.5 py-2" : "px-3 py-2.5"}`}>
        <ChevronLeft className="h-4 w-4 opacity-90" aria-hidden="true" />
        {avatar ? (
          <span className="shrink-0 overflow-hidden rounded-full">{avatar}</span>
        ) : (
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold"
            style={{ background: color }}
            aria-hidden="true"
          >
            {shopName.charAt(0)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-[12.5px] font-semibold leading-tight">{shopName}</span>
          <span className="block text-[9.5px] leading-tight text-white/75">online</span>
        </span>
      </div>
      <div
        className="flex flex-1 flex-col justify-end gap-2 overflow-hidden p-2.5"
        style={{
          backgroundImage:
            "radial-gradient(rgba(17,27,33,0.06) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        {message ? (
          <div className={`ml-auto max-w-[92%] ${animate ? "animate-bubble-pop" : ""} rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 pb-1 pt-1.5 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]`}>
            <p className={`whitespace-pre-wrap break-words leading-[1.4] ${compact ? "text-[10.5px]" : "text-[11.5px]"}`}>
              {renderWhatsAppText(message)}
            </p>
            <p className="mt-0.5 flex items-center justify-end gap-1 text-[9px] text-[#667781]">
              {time}
              <CheckCheck className="h-3 w-3 text-[#53bdeb]" aria-label="Read" />
            </p>
          </div>
        ) : (
          <p className="mx-auto mb-6 max-w-[80%] rounded-lg bg-white/80 px-3 py-2 text-center text-[11px] text-[#54656f]">{empty}</p>
        )}
      </div>
    </div>
  );
}
