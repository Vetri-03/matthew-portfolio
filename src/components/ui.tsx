import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import type { IconName, SectionId } from "../data";

export const EASE = [0.2, 0.7, 0.2, 1] as const;

/** True when the visitor asked for reduced motion. */
export const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True on mouse/trackpad devices, where hover effects and the cursor make sense. */
export const finePointer = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Lets inline styles carry CSS custom properties without a cast at every call site. */
export const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties;

/* ---------- App-wide actions ---------- */
export type AppActions = {
  go: (id: SectionId) => void;
  openPalette: () => void;
  toast: (text: string) => void;
};
export const ActionsContext = createContext<AppActions>({ go: () => {}, openPalette: () => {}, toast: () => {} });
export const useActions = () => useContext(ActionsContext);

/* ---------- Toasts ---------- */
export function useToasts() {
  const [items, setItems] = useState<{ id: number; text: string }[]>([]);
  const next = useRef(0);
  const toast = useCallback((text: string) => {
    const id = ++next.current;
    setItems((list) => [...list.slice(-2), { id, text }]);
    window.setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 3200);
  }, []);
  const view = (
    <div className="toasts" role="status" aria-live="polite">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div key={t.id} className="toast" initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}>
            <span className="ping-dot" aria-hidden />
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
  return { toast, view };
}

export function useCopy() {
  const { toast } = useActions();
  return useCallback(
    async (value: string, what: string) => {
      try {
        await navigator.clipboard.writeText(value);
        toast(`${what} copied to clipboard`);
      } catch {
        toast(`${what}: ${value}`);
      }
    },
    [toast],
  );
}

/* ---------- Icons: one stroke set, drawn on a 24px grid ---------- */
const paths: Record<IconName, ReactNode> = {
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />,
  stack: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>
  ),
  spark: <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7ZM19 15.5c.3 1.7.8 2.2 2.5 2.5-1.7.3-2.2.8-2.5 2.5-.3-1.7-.8-2.2-2.5-2.5 1.7-.3 2.2-.8 2.5-2.5Z" />,
  headset: (
    <>
      <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
      <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.2 18.6L4.5 19.5Z" />
      <path d="M9 8.6c0-.4.3-.8.7-.8h.6c.3 0 .5.2.6.4l.6 1.5c.1.3 0 .5-.2.7l-.5.5a6 6 0 0 0 2.9 2.9l.5-.5c.2-.2.5-.3.7-.2l1.5.6c.3.1.4.3.4.6v.6c0 .4-.4.7-.8.7A6.6 6.6 0 0 1 9 8.6Z" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16M8 7.6v.1M11.5 16v-5.5M11.5 13c0-1.5 1-2.6 2.4-2.6 1.4 0 2.1 1 2.1 2.6V16" />
    </>
  ),
  phone: <path d="M5 4.5c0-.6.5-1 1-1h2.3c.4 0 .8.3.9.7l.9 3c.1.4 0 .8-.3 1L8.4 9.5a11 11 0 0 0 6.1 6.1l1.3-1.4c.3-.3.7-.4 1-.3l3 .9c.4.1.7.5.7.9V18c0 .6-.4 1-1 1A15 15 0 0 1 5 4.5Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5c0 1.1.9 2 2 2h2.5" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </>
  ),
  cap: (
    <>
      <path d="m12 4 10 5-10 5L2 9l10-5Z" />
      <path d="M6 11v4.5c0 1.4 2.7 3 6 3s6-1.6 6-3V11M22 9v5" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.3-1.5 7 5-2.5 5 2.5-1.5-7" />
      <path d="m10 9 1.4 1.4L14 7.8" />
    </>
  ),
  bug: (
    <>
      <rect x="7" y="8" width="10" height="12" rx="5" />
      <path d="M9 8a3 3 0 0 1 6 0M12 12v8M3 13h4M17 13h4M4 7l3 2M20 7l-3 2M4 19l3-2M20 19l-3-2" />
    </>
  ),
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8c0-1.1.9-2 2-2h4" />,
  send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />,
};

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}

/* ---------- Section heading: a small waypoint label over a big title ---------- */
export function SectionHead({ n, kicker, title, intro }: { n: string; kicker: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <header className="section-head">
      <motion.p
        className="kicker"
        initial={reduceMotion ? false : { opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <span className="kicker-pin" aria-hidden>
          <Icon name="pin" size={14} />
        </span>
        <span className="kicker-n">{n}</span>
        <span className="kicker-line" aria-hidden />
        {kicker}
      </motion.p>
      <motion.h2
        className="section-title"
        initial={reduceMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
      >
        {title}
      </motion.h2>
      {intro ? (
        <motion.p
          className="section-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
        >
          {intro}
        </motion.p>
      ) : null}
    </header>
  );
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "article" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/** Counts up from zero the first time it is seen. */
export function Counter({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-10% 0px" });
  const [shown, setShown] = useState(reduceMotion ? value : 0);
  useEffect(() => {
    if (!seen || reduceMotion) return;
    const controls = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: setShown });
    return () => controls.stop();
  }, [seen, value]);
  return (
    <span ref={ref}>
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Pulls its child a little toward the pointer, like a magnet. */
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });
  if (!finePointer || reduceMotion) return <span className={className}>{children}</span>;
  return (
    <motion.span
      className={className}
      style={{ x: sx, y: sy, display: "inline-flex" }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Tracks the pointer inside an element as --mx / --my, for spotlight and tilt effects. */
export function spotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}
