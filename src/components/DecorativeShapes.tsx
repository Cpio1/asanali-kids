/**
 * Небольшие декоративные SVG-элементы «Мир фантазий».
 * Все они скрыты от экранных читалок и не перехватывают клики.
 */
type DecoProps = { className?: string; style?: React.CSSProperties };

const base = { "aria-hidden": true, focusable: false } as const;

export function Cloud({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 120 64" className={`pointer-events-none ${className}`} style={style}>
      <path
        d="M24 58c-11 0-20-8-20-18s9-18 20-18c2 0 4 0 6 1C34 11 45 4 57 4c15 0 27 10 29 23 2-1 5-1 7-1 12 0 23 9 23 20s-10 12-22 12H24z"
        fill="#fff"
      />
      <path d="M30 50c8 3 50 3 66 0" stroke="#e6dcfb" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Star({ className = "", style, color = "#FFCE55" }: DecoProps & { color?: string }) {
  return (
    <svg {...base} viewBox="0 0 40 40" className={`pointer-events-none ${className}`} style={style}>
      <path
        className="anim-twinkle"
        style={{ animationDelay: style?.animationDelay }}
        d="M20 3c1.6 0 2.4 6.4 4.6 9.2 2.6 3.3 11 3.7 11.4 5.5.4 1.7-6.3 5.3-7.4 8.8-1.2 3.7 2.2 10.4.7 11.4-1.5 1-7.3-4.2-9.3-4.2s-7.8 5.2-9.3 4.2c-1.5-1 1.9-7.7.7-11.4C10.3 23 3.6 19.4 4 17.7c.4-1.8 8.8-2.2 11.4-5.5C17.6 9.4 18.4 3 20 3z"
        fill={color}
        stroke="#33225F"
        strokeOpacity=".12"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className = "", style, color = "#AA90ED" }: DecoProps & { color?: string }) {
  return (
    <svg {...base} viewBox="0 0 24 24" className={`pointer-events-none ${className}`} style={style}>
      <path className="anim-twinkle" d="M12 1c.8 5.6 3.4 8.6 11 11-7.6 2.4-10.2 5.4-11 11-.8-5.6-3.4-8.6-11-11 7.6-2.4 10.2-5.4 11-11z" fill={color} />
    </svg>
  );
}

export function Sun({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 80 80" className={`pointer-events-none ${className}`} style={style}>
      <g className="anim-spin" style={{ transformOrigin: "40px 40px" }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x="37" y="2" width="6" height="14" rx="3" fill="#FFCE55" transform={`rotate(${i * 36} 40 40)`} />
        ))}
      </g>
      <circle cx="40" cy="40" r="20" fill="#FFCE55" />
      <circle cx="33" cy="37" r="2.4" fill="#33225F" />
      <circle cx="47" cy="37" r="2.4" fill="#33225F" />
      <path d="M32 45c4 5 12 5 16 0" stroke="#33225F" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="28" cy="44" r="3" fill="#FFAA91" opacity=".8" />
      <circle cx="52" cy="44" r="3" fill="#FFAA91" opacity=".8" />
    </svg>
  );
}

export function Rainbow({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 200 104" className={`pointer-events-none ${className}`} style={style} fill="none" strokeLinecap="round">
      <path d="M12 100a88 88 0 0 1 176 0" stroke="#AA90ED" strokeWidth="14" />
      <path d="M30 100a70 70 0 0 1 140 0" stroke="#FFAA91" strokeWidth="14" />
      <path d="M48 100a52 52 0 0 1 104 0" stroke="#FFCE55" strokeWidth="14" />
      <path d="M66 100a34 34 0 0 1 68 0" stroke="#E6DCFB" strokeWidth="14" />
    </svg>
  );
}

export function Heart({ className = "", style, color = "#FFAA91" }: DecoProps & { color?: string }) {
  return (
    <svg {...base} viewBox="0 0 32 30" className={`pointer-events-none ${className}`} style={style}>
      <path d="M16 28S2 19.5 2 10.2C2 5.6 5.4 2 9.6 2c2.7 0 5 1.5 6.4 3.7C17.4 3.5 19.7 2 22.4 2 26.6 2 30 5.6 30 10.2 30 19.5 16 28 16 28z" fill={color} />
    </svg>
  );
}

/** Многоцветная волна-разделитель между разделами. */
export function Waves({ className = "", flip = false, top = "#ffffff" }: { className?: string; flip?: boolean; top?: string }) {
  return (
    <svg
      {...base}
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`pointer-events-none block w-full ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path d="M0 40c160-34 320-34 480 0s320 34 480 0 320-34 480 0v50H0z" fill="#FFCE55" opacity=".55" />
      <path d="M0 54c180-30 340-26 520 4s360 28 520-2 260-30 400-6v40H0z" fill="#FFAA91" opacity=".6" />
      <path d="M0 66c200-22 380-18 560 6s380 20 560-4 220-18 320-8v30H0z" fill="#AA90ED" opacity=".55" />
      <path d="M0 78c240-16 480-14 720 2s480 14 720-2v12H0z" fill={top} />
    </svg>
  );
}

/** Иллюстрация-заглушка вместо фотографии (не изображает реальное здание). */
export function PhotoPlaceholderArt({ className = "" }: { className?: string }) {
  return (
    <svg {...base} viewBox="0 0 320 240" className={`pointer-events-none ${className}`} preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="240" fill="#F8F3FF" />
      <circle cx="252" cy="58" r="26" fill="#FFCE55" />
      <path d="M0 176c60-26 120-26 180-6s100 18 140-4v74H0z" fill="#E6DCFB" />
      <path d="M0 200c70-18 140-14 200 4s90 10 120 0v36H0z" fill="#AA90ED" opacity=".55" />
      <g opacity=".9">
        <path d="M90 186V118l50-34 50 34v68z" fill="#fff" />
        <path d="M80 122l60-42 60 42" stroke="#FFAA91" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="128" y="146" width="24" height="40" rx="12" fill="#FFCE55" />
        <circle cx="140" cy="118" r="10" fill="#AA90ED" opacity=".7" />
      </g>
      <path d="M40 74c0-8 7-14 15-14 3-8 11-13 19-13 11 0 20 8 20 18 7 0 12 5 12 11H40z" fill="#fff" />
    </svg>
  );
}

/* ── Еда и посуда для раздела «Питание» ─────────────────────────────── */
export function AppleArt({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 48 48" className={`pointer-events-none ${className}`} style={style}>
      <path d="M24 14c-6-5-18-3-18 10 0 11 8 20 13 20 2 0 3-1 5-1s3 1 5 1c5 0 13-9 13-20 0-13-12-15-18-10z" fill="#FFAA91" />
      <path d="M24 14c0-5 2-8 5-10" stroke="#7a5a3a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M26 10c3-4 9-4 11-1-3 3-8 3-11 1z" fill="#7ccf8c" />
      <ellipse cx="15" cy="22" rx="3" ry="5" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function CarrotArt({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 48 48" className={`pointer-events-none ${className}`} style={style}>
      <path d="M30 16L8 42c-1 1 0 2 1 1l27-20c3-3 0-9-6-7z" fill="#FF9B5C" />
      <path d="M17 31l4 3M22 25l4 3" stroke="#e8775a" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 15c0-6 3-10 6-11-1 4 0 7 2 9-4-1-6 0-8 2zM34 17c5-2 10-1 12 2-4 0-7 1-9 4" fill="#7ccf8c" />
    </svg>
  );
}

export function PearArt({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 48 48" className={`pointer-events-none ${className}`} style={style}>
      <path d="M24 10c-5 0-6 6-7 10-1 5-8 8-8 15 0 6 6 10 15 10s15-4 15-10c0-7-7-10-8-15-1-4-2-10-7-10z" fill="#FFCE55" />
      <path d="M24 10V4" stroke="#7a5a3a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M25 7c3-3 7-3 9 0-3 2-6 2-9 0z" fill="#7ccf8c" />
      <ellipse cx="17" cy="32" rx="3" ry="5" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function CupArt({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 48 48" className={`pointer-events-none ${className}`} style={style}>
      <path d="M10 18h24v12c0 7-5 12-12 12s-12-5-12-12z" fill="#AA90ED" />
      <path d="M34 21h3a5 5 0 0 1 0 10h-3" stroke="#AA90ED" strokeWidth="3.4" fill="none" />
      <path d="M17 6c-2 3 2 4 0 8M24 5c-2 3 2 4 0 8" stroke="#E6DCFB" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="18" cy="28" r="2" fill="#fff" opacity=".6" />
    </svg>
  );
}

export function SpoonArt({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 24 96" className={`pointer-events-none ${className}`} style={style}>
      <ellipse cx="12" cy="16" rx="9" ry="14" fill="#E6DCFB" />
      <rect x="9" y="28" width="6" height="64" rx="3" fill="#E6DCFB" />
    </svg>
  );
}

export function ForkArt({ className = "", style }: DecoProps) {
  return (
    <svg {...base} viewBox="0 0 24 96" className={`pointer-events-none ${className}`} style={style}>
      <path d="M3 4v18c0 5 4 8 9 8s9-3 9-8V4" stroke="#E6DCFB" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M12 4v22" stroke="#E6DCFB" strokeWidth="4" strokeLinecap="round" />
      <rect x="9" y="28" width="6" height="64" rx="3" fill="#E6DCFB" />
    </svg>
  );
}

/* ── Иконки кружков ──────────────────────────────────────────────────── */
export function DanceIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 50c10-6 18 4 28-2s14-14 24-10" stroke="#FFAA91" strokeWidth="4" />
      <circle cx="30" cy="12" r="6" fill="#33225F" />
      <path d="M30 20l-2 16 8 10M28 36l-8 10" stroke="#33225F" strokeWidth="4.5" />
      <path d="M29 24l-12-6M30 24l12-8" stroke="#33225F" strokeWidth="4.5" />
      <path d="M24 30h12l4 10H20z" fill="#AA90ED" />
    </svg>
  );
}

export function MusicIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 44V14l26-6v30" stroke="#33225F" strokeWidth="4.5" />
      <path d="M24 22l26-6" stroke="#33225F" strokeWidth="4.5" />
      <ellipse cx="17" cy="45" rx="8" ry="6.5" fill="#AA90ED" />
      <ellipse cx="43" cy="39" rx="8" ry="6.5" fill="#FFAA91" />
      <path d="M8 18l3-3M6 26h4M12 10l1-4" stroke="#FFCE55" strokeWidth="3" />
    </svg>
  );
}

export function SportIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="42" cy="42" r="14" fill="#FFCE55" />
      <path d="M30 37c8 1 16 6 18 17M33 31c3 7 3 16-2 22M45 28c-4 4-5 10-4 16" stroke="#33225F" strokeWidth="2.6" opacity=".55" />
      <circle cx="18" cy="10" r="6" fill="#33225F" />
      <path d="M18 18v14l-6 12M18 32l8 8M18 22l-10 4M18 22l9-6" stroke="#33225F" strokeWidth="4.5" />
    </svg>
  );
}

/* ── Автобус и дорога для блока «Развозка» ──────────────────────────── */
export function BusArt({ className = "" }: { className?: string }) {
  return (
    <svg {...base} viewBox="0 0 220 120" className={`pointer-events-none ${className}`}>
      <g className="anim-bus">
        <path d="M14 88V36c0-14 10-24 24-24h120c22 0 40 22 46 46l4 14v16c0 5-4 8-8 8H22c-4 0-8-3-8-8z" fill="#FFCE55" />
        <path d="M14 70h194" stroke="#FFAA91" strokeWidth="8" />
        <rect x="28" y="26" width="30" height="26" rx="9" fill="#fff" />
        <rect x="66" y="26" width="30" height="26" rx="9" fill="#fff" />
        <rect x="104" y="26" width="30" height="26" rx="9" fill="#fff" />
        <path d="M144 26h14c12 0 24 12 28 26h-42z" fill="#E6DCFB" />
        {/* пассажиры-кружочки */}
        <circle cx="43" cy="42" r="7" fill="#FFE3DA" />
        <circle cx="81" cy="42" r="7" fill="#FFE3DA" />
        <circle cx="119" cy="42" r="7" fill="#FFE3DA" />
        <path d="M37 39c2-5 10-5 12 0M75 39c2-5 10-5 12 0M113 39c2-5 10-5 12 0" stroke="#33225F" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="200" cy="78" r="5" fill="#fff" />
        <rect x="4" y="80" width="14" height="8" rx="4" fill="#AA90ED" />
        <text x="72" y="64" fontSize="10" fontWeight="900" fill="#33225F" fontFamily="var(--font-nunito), sans-serif">
          АСАНАЛИ
        </text>
      </g>
      <g>
        <circle cx="56" cy="96" r="15" fill="#33225F" />
        <circle cx="56" cy="96" r="6" fill="#E6DCFB" />
        <circle cx="164" cy="96" r="15" fill="#33225F" />
        <circle cx="164" cy="96" r="6" fill="#E6DCFB" />
      </g>
    </svg>
  );
}

/* ── Раздел «Родителям» ─────────────────────────────────────────────── */
/** Цветок в трёх стадиях: раскрылся, бутон, росток. */
export function FlowerArt({ stage, className = "" }: { stage: "bloom" | "bud" | "sprout"; className?: string }) {
  return (
    <svg {...base} viewBox="0 0 64 80" className={`pointer-events-none ${className}`}>
      <path d={stage === "sprout" ? "M32 70V46" : "M32 70c-2-12 2-20 0-36"} stroke="#5fb874" strokeWidth="4" strokeLinecap="round" fill="none" />
      {stage === "sprout" ? (
        <>
          <path d="M32 50c-2-11-11-14-19-12 1 9 9 14 19 12z" fill="#7ccf8c" />
          <path d="M32 46c1-11 10-15 18-13 0 9-8 15-18 13z" fill="#96dba4" />
        </>
      ) : (
        <path d="M32 58c2-9 10-11 16-9-1 7-8 11-16 9z" fill="#7ccf8c" />
      )}
      {stage === "bud" && (
        <>
          <path d="M32 38c-10 0-14-9-12-20 5 1 8 4 12 9 4-5 7-8 12-9 2 11-2 20-12 20z" fill="#FFAA91" />
          <path d="M32 38c-6-4-7-16 0-26 7 10 6 22 0 26z" fill="#FFCE55" />
        </>
      )}
      {stage === "bloom" && (
        <>
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} cx="32" cy="12" rx="8" ry="10" fill={r % 120 ? "#AA90ED" : "#c3aff4"} transform={`rotate(${r} 32 24)`} />
          ))}
          <circle cx="32" cy="24" r="9" fill="#FFCE55" />
          <circle cx="29" cy="23" r="1.4" fill="#33225F" />
          <circle cx="35" cy="23" r="1.4" fill="#33225F" />
          <path d="M29 27c1.8 1.7 4.2 1.7 6 0" stroke="#33225F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </>
      )}
      <path d="M10 72c6-7 13-5 22-5s16-2 22 5c1 4-4 6-22 6s-23-2-22-6z" fill="#E8B98F" />
    </svg>
  );
}

/** Уютный домик, где остаются вещи. */
export function HouseArt({ className = "" }: { className?: string }) {
  return (
    <svg {...base} viewBox="0 0 220 210" className={`pointer-events-none ${className}`}>
      <path d="M12 190c30-16 60-10 98-10s70-6 98 10c4 12-34 16-98 16S8 202 12 190z" fill="#E6DCFB" />
      <path d="M150 62V34c0-5 20-5 20 0v46z" fill="#E8775A" />
      <path d="M160 24c-7 0-8-9-1-10 1-8 14-8 15 0 8 0 8 10 1 10z" fill="#fff" stroke="#E6DCFB" strokeWidth="2" />
      <path d="M42 98c-2 28-2 56 2 88 44 6 88 6 132 0 4-32 4-60 2-88l-68-50z" fill="#FFF1C9" />
      <path d="M26 104C52 84 82 60 104 38c4-4 8-4 12 0 22 22 52 46 78 66" stroke="#AA90ED" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M92 188v-38c0-24 36-24 36 0v38c-12 1-24 1-36 0z" fill="#FFAA91" />
      <circle cx="119" cy="164" r="3" fill="#33225F" />
      <rect x="55" y="118" width="27" height="29" rx="11" fill="#fff" />
      <rect x="138" y="118" width="27" height="29" rx="11" fill="#fff" />
      <circle cx="69" cy="133" r="4" fill="#33225F" />
      <circle cx="151" cy="133" r="4" fill="#33225F" />
      <path d="M110 108c-14-8-14-22-5-22 3 0 5 3 5 5 0-2 2-5 5-5 9 0 9 14-5 22z" fill="#E8775A" />
    </svg>
  );
}
