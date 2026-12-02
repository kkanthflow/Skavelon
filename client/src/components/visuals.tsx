import { motion, useReducedMotion } from "framer-motion";
import type { ServiceVisual } from "@/content/services";

/**
 * Line-drawn "engineering diagrams", one per discipline. Each responds to
 * `active` (hover / in-view) with a motion that explains the service:
 * modules assemble, layouts reflow, screens fan out, a perimeter rejects an
 * intrusion, a route is chosen. Decorative: aria-hidden.
 */
const T = { type: "spring" as const, stiffness: 120, damping: 18 };
const CORAL = "#d85a30";

function Modules({ active }: { active: boolean }) {
  const cells = Array.from({ length: 12 }, (_, i) => ({ c: i % 4, r: Math.floor(i / 4) }));
  const lit = new Set([1, 6, 8, 11]);
  return (
    <svg viewBox="0 0 400 300" fill="none" className="h-full w-full">
      {cells.map(({ c, r }, i) => (
        <motion.rect
          key={i}
          width="70"
          height="58"
          rx="3"
          stroke="currentColor"
          strokeOpacity={0.35}
          animate={{
            x: 40 + c * 82 + (active && lit.has(i) ? (i % 2 ? 8 : -8) : 0),
            y: 40 + r * 76 + (active && lit.has(i) ? -6 : 0),
            fill: active && lit.has(i) ? CORAL : "rgba(0,0,0,0)",
            fillOpacity: active && lit.has(i) ? 0.9 : 0,
          }}
          transition={{ ...T, delay: i * 0.02 }}
        />
      ))}
      <motion.path
        d="M75 99 L157 175 L239 99 L321 251"
        stroke={CORAL}
        strokeWidth="1.5"
        strokeDasharray="4 6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: active ? 1 : 0.15 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

function Browser({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 400 300" fill="none" className="h-full w-full">
      <rect x="30" y="30" width="340" height="240" rx="6" stroke="currentColor" strokeOpacity={0.4} />
      <line x1="30" y1="58" x2="370" y2="58" stroke="currentColor" strokeOpacity={0.3} />
      {[46, 60, 74].map((x) => (
        <circle key={x} cx={x} cy="44" r="4" stroke="currentColor" strokeOpacity={0.5} />
      ))}
      <rect x="110" y="38" width="180" height="12" rx="6" stroke="currentColor" strokeOpacity={0.25} />
      <motion.rect y="72" rx="3" height="184" stroke="currentColor" strokeOpacity={0.35} x="44"
        animate={{ width: active ? 60 : 96 }} transition={T} />
      {[0, 1, 2, 3].map((i) => (
        <motion.rect
          key={i}
          rx="3"
          stroke={i === 0 ? CORAL : "currentColor"}
          strokeOpacity={i === 0 ? 1 : 0.35}
          fill={i === 0 ? CORAL : "none"}
          fillOpacity={i === 0 ? 0.15 : 0}
          animate={
            active
              ? { x: 116 + (i % 2) * 124, y: 72 + Math.floor(i / 2) * 96, width: 116, height: 88 }
              : { x: 152, y: 72 + i * 47, width: 204, height: 38 }
          }
          transition={{ ...T, delay: i * 0.04 }}
        />
      ))}
    </svg>
  );
}

function Device({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 400 300" fill="none" className="h-full w-full">
      {[-2, -1, 0].map((k) => (
        <motion.g key={k} animate={{ x: active ? k * 58 : k * 8, rotate: active ? k * 7 : 0, opacity: k === 0 ? 1 : 0.55 }}
          style={{ originX: "200px", originY: "270px" }} transition={{ ...T, delay: (k + 2) * 0.05 }}>
          <rect x="150" y="30" width="110" height="230" rx="18" fill="#0b0b0c" stroke={k === 0 ? CORAL : "currentColor"} strokeOpacity={k === 0 ? 1 : 0.4} />
          <rect x="185" y="40" width="40" height="6" rx="3" fill="currentColor" fillOpacity={0.25} />
          <rect x="164" y="62" width="82" height="52" rx="4" stroke="currentColor" strokeOpacity={0.3} />
          {[126, 142, 158].map((y) => (
            <rect key={y} x="164" y={y} width={y === 158 ? 50 : 82} height="6" rx="3" fill="currentColor" fillOpacity={0.2} />
          ))}
          {k === 0 && <motion.rect x="164" y="214" width="82" height="28" rx="14" fill={CORAL} animate={{ opacity: active ? 1 : 0.5 }} />}
        </motion.g>
      ))}
    </svg>
  );
}

function Perimeter({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 300" fill="none" className="h-full w-full">
      {[110, 80, 50].map((r, i) => (
        <circle key={r} cx="200" cy="150" r={r} stroke="currentColor" strokeOpacity={0.18 + i * 0.12} strokeDasharray={i === 0 ? "3 7" : undefined} />
      ))}
      <rect x="186" y="136" width="28" height="28" rx="3" fill={CORAL} />
      <motion.g
        style={{ originX: "200px", originY: "150px" }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      >
        <path d="M200 150 L200 40 A110 110 0 0 1 295 95 Z" fill={CORAL} fillOpacity={0.1} />
        <line x1="200" y1="150" x2="200" y2="40" stroke={CORAL} strokeOpacity={0.7} />
      </motion.g>
      {[[90, 70], [320, 90], [110, 240], [300, 230]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="currentColor" fillOpacity={0.6} />
      ))}
      <motion.g animate={{ x: active ? 0 : -40, opacity: active ? 1 : 0.4 }} transition={T}>
        <circle cx="350" cy="150" r="7" stroke={CORAL} strokeWidth="1.5" />
        <motion.path d="M343 143 L357 157 M357 143 L343 157" stroke={CORAL} strokeWidth="1.5"
          animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.4, delay: 0.3 }} />
      </motion.g>
      <motion.line x1="320" y1="150" x2="312" y2="150" stroke={CORAL} strokeWidth="2" animate={{ opacity: active ? 1 : 0 }} />
    </svg>
  );
}

function Routes({ active }: { active: boolean }) {
  const paths = [
    "M40 150 C120 150 120 60 200 60 S300 60 360 40",
    "M40 150 C120 150 140 150 200 150 S290 120 360 150",
    "M40 150 C120 150 120 240 200 240 S300 250 360 262",
  ];
  return (
    <svg viewBox="0 0 400 300" fill="none" className="h-full w-full">
      {paths.map((d, i) => (
        <path key={i} d={d} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="2 6" />
      ))}
      <motion.path d={paths[1]} stroke={CORAL} strokeWidth="2" initial={{ pathLength: 0 }}
        animate={{ pathLength: active ? 1 : 0.2 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} />
      <circle cx="40" cy="150" r="6" fill="currentColor" />
      {[[360, 40], [360, 150], [360, 262]].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r="6" stroke={i === 1 ? CORAL : "currentColor"} strokeOpacity={i === 1 ? 1 : 0.4}
          animate={{ fill: active && i === 1 ? CORAL : "rgba(0,0,0,0)" }} transition={{ delay: active ? 0.8 : 0 }} />
      ))}
      {[200].map((x) => [60, 150, 240].map((y) => (
        <rect key={`${x}${y}`} x={x - 5} y={y - 5} width="10" height="10" transform={`rotate(45 ${x} ${y})`} stroke="currentColor" strokeOpacity={0.5} fill="#0b0b0c" />
      )))}
    </svg>
  );
}

export function ServiceDiagram({ kind, active }: { kind: ServiceVisual; active: boolean }) {
  const map = { modules: Modules, browser: Browser, device: Device, perimeter: Perimeter, routes: Routes };
  const C = map[kind];
  return (
    <div aria-hidden className="h-full w-full">
      <C active={active} />
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Product identity mark — typographic monogram inside a registration frame.
   Clearly an identity study, not a fabricated product screenshot.
--------------------------------------------------------------------------- */
export function ProductMark({ code, tone, className = "" }: { code: string; tone: "coral" | "bone"; className?: string }) {
  const fg = tone === "coral" ? "text-coral" : "text-bone";
  return (
    <div aria-hidden className={`relative aspect-square w-full ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-current opacity-40" fill="none">
        <circle cx="100" cy="100" r="92" stroke="currentColor" strokeDasharray="1 5" />
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeOpacity="0.5" />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1="100" y1="2" x2="100" y2="16" stroke="currentColor" transform={`rotate(${a} 100 100)`} />
        ))}
      </svg>
      <div className={`absolute inset-0 flex items-center justify-center ${fg}`}>
        <span className="font-display text-[clamp(3rem,9vw,7rem)] font-semibold leading-none tracking-[-0.06em]">{code}</span>
      </div>
    </div>
  );
}
