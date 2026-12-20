import { useId } from "react";
import type { DemoShop } from "@/lib/marketing";
import { RajLogo } from "./RajLogo";

type Kind = DemoShop["key"];

function PriyaLogo({ className }: { className: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#5b21b6" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${id}-bg)`} />
      <path d="M24 8.5a2.4 2.4 0 1 1 2.4 2.4c-1.2 0-2.4.8-2.4 2v1.2" stroke="#ede9fe" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M11 20.5 24 14l13 6.5" stroke="#ede9fe" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text x="24" y="38" textAnchor="middle" fontSize="18" fontWeight="700" fontStyle="italic" fill="#ffffff" fontFamily="Georgia, ui-serif, serif">
        P
      </text>
    </svg>
  );
}

function VikramLogo({ className }: { className: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#64748b" />
          <stop offset="1" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${id}-bg)`} />
      <g stroke="#e2e8f0" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <circle cx="17" cy="11.5" r="3" />
        <circle cx="31" cy="11.5" r="3" />
        <path d="m19.2 13.6 9.6 6.4M28.8 13.6l-9.6 6.4" />
      </g>
      <text x="24" y="39" textAnchor="middle" fontSize="19" fontWeight="800" fill="#ffffff" fontFamily="ui-sans-serif, system-ui">
        V
      </text>
    </svg>
  );
}

export function ShopLogo({ kind, className = "h-14 w-14" }: { kind: Kind; className?: string }) {
  if (kind === "boutique") return <PriyaLogo className={className} />;
  if (kind === "salon") return <VikramLogo className={className} />;
  return <RajLogo className={className} />;
}

export function ShopLogoBadge({ kind }: { kind: Kind }) {
  return (
    <span className="block rounded-[14px] bg-white p-[3px] shadow-[0_8px_18px_rgba(11,27,58,0.22)]">
      <ShopLogo kind={kind} className="h-14 w-14" />
    </span>
  );
}

const palette: Record<Kind, { awning: string; door: string; glass: string; glow: [string, string] }> = {
  restaurant: { awning: "#2563eb", door: "#1e3a8a", glass: "#60a5fa", glow: ["#fff7d6", "#fcd98a"] },
  boutique: { awning: "#7c3aed", door: "#4c1d95", glass: "#c4b5fd", glow: ["#fdf4ff", "#f5d0fe"] },
  salon: { awning: "#334155", door: "#0f172a", glass: "#94a3b8", glow: ["#f8fafc", "#dbeafe"] },
};

function WindowScene({ kind, x }: { kind: Kind; x: number }) {
  const ink = palette[kind].door;
  if (kind === "boutique") {
    return (
      <g fill={ink} opacity="0.75">
        {[x + 22, x + 64].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="75" r="3.2" />
            <path d={`M${cx - 4} 79h8l7 22h-22Z`} />
            <rect x={cx - 0.8} y="101" width="1.6" height="9" />
            <rect x={cx - 6} y="109" width="12" height="1.6" rx="0.8" />
          </g>
        ))}
        <path d={`M${x + 36} 72h14M${x + 43} 72v-4`} stroke={ink} strokeWidth="1.2" />
      </g>
    );
  }
  if (kind === "salon") {
    return (
      <g>
        {[x + 22, x + 64].map((cx) => (
          <g key={cx}>
            <rect x={cx - 11} y="70" width="22" height="24" rx="11" fill="#ffffff" stroke={ink} strokeOpacity="0.5" strokeWidth="1.2" />
            <g fill={ink} opacity="0.75">
              <rect x={cx - 8} y="98" width="16" height="6" rx="2" />
              <rect x={cx - 7} y="92" width="14" height="7" rx="2" />
              <rect x={cx - 1} y="104" width="2" height="6" />
              <rect x={cx - 6} y="109" width="12" height="1.6" rx="0.8" />
            </g>
          </g>
        ))}
      </g>
    );
  }
  return (
    <g fill={ink} opacity="0.75">
      {[x + 14, x + 54].map((cx) => (
        <g key={cx}>
          <rect x={cx - 12} y="96" width="24" height="3" rx="1" />
          <rect x={cx - 1} y="99" width="2" height="12" />
          <circle cx={cx - 15} cy="94" r="4" />
          <rect x={cx - 18} y="97" width="6" height="12" rx="2" />
          <circle cx={cx + 15} cy="94" r="4" />
          <rect x={cx + 12} y="97" width="6" height="12" rx="2" />
        </g>
      ))}
    </g>
  );
}

export function ShopCover({ kind, name }: { kind: Kind; name: string }) {
  const id = useId();
  const p = palette[kind];
  const stripes = Array.from({ length: 13 }, (_, i) => i);
  return (
    <svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id={`${id}-glow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.glow[0]} />
          <stop offset="1" stopColor={p.glow[1]} />
        </linearGradient>
      </defs>
      <rect width="300" height="120" fill={`url(#${id}-sky)`} />
      <circle cx="262" cy="14" r="7" fill="#e0ecff" opacity="0.85" />
      <rect x="18" y="30" width="264" height="92" fill="#f8fbff" />
      <rect x="80" y="9" width="140" height="21" rx="4" fill="#0b1b3a" />
      <text x="150" y="23.5" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.2" fill="#ffffff" fontFamily="ui-sans-serif, system-ui">
        {name.toUpperCase()}
      </text>
      {stripes.map((i) => (
        <rect key={i} x={18 + i * 20.3} y="30" width="20.3" height="13" fill={i % 2 ? "#ffffff" : p.awning} />
      ))}
      {stripes.map((i) => (
        <circle key={`s${i}`} cx={28.15 + i * 20.3} cy="43" r="10.15" fill={i % 2 ? "#ffffff" : p.awning} />
      ))}
      <path d="M18 58 Q84 70 150 58 T282 58" stroke="#0b1b3a" strokeOpacity="0.35" strokeWidth="0.8" fill="none" />
      {[30, 52, 74, 96, 118, 140, 162, 184, 206, 228, 250, 270].map((x, i) => (
        <circle key={x} cx={x} cy={60 + Math.sin(i * 0.9) * 3 + 2} r="1.8" fill="#fde68a" />
      ))}
      <rect x="30" y="66" width="86" height="48" rx="3" fill={`url(#${id}-glow)`} />
      <rect x="184" y="66" width="86" height="48" rx="3" fill={`url(#${id}-glow)`} />
      <WindowScene kind={kind} x={30} />
      <WindowScene kind={kind} x={184} />
      <rect x="128" y="64" width="44" height="58" rx="3" fill={p.door} />
      <rect x="133" y="69" width="15" height="48" rx="1.5" fill={p.glass} opacity="0.5" />
      <rect x="152" y="69" width="15" height="48" rx="1.5" fill={p.glass} opacity="0.5" />
      {kind === "salon" && (
        <g>
          <rect x="120" y="70" width="5" height="26" rx="2.5" fill="#ffffff" stroke="#0f172a" strokeOpacity="0.4" strokeWidth="0.6" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M120 ${74 + i * 6}l5 -3v2.4l-5 3Z`} fill={i % 2 ? "#2563eb" : "#dc2626"} />
          ))}
        </g>
      )}
      <circle cx="10" cy="108" r="11" fill="#1f7a4d" />
      <circle cx="290" cy="108" r="11" fill="#1f7a4d" />
      <rect x="0" y="116" width="300" height="4" fill="#cbd5e1" />
    </svg>
  );
}
