import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { mailLink, profile, sections, whatsappLink, type IconName, type SectionId } from "../data";
import { EASE, Icon, cssVars, finePointer, reduceMotion, useActions, useCopy } from "./ui";

/* ---------- Intro: the GPS receiver locks onto satellites ---------- */
const satPosition = (i: number) => {
  const a = ((i * 30 + (i % 3) * 11) * Math.PI) / 180;
  const r = 17 + (i % 4) * 7.5;
  return { left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%` };
};

export function SignalLock({ onDone }: { onDone: () => void }) {
  const [sats, setSats] = useState(0);
  const locked = sats >= 12;

  useEffect(() => {
    const tick = window.setInterval(() => setSats((n) => Math.min(12, n + 1)), 95);
    const done = window.setTimeout(onDone, 2300);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(done);
    };
  }, [onDone]);

  return (
    <motion.div
      className="lock"
      onClick={onDone}
      initial={{ clipPath: "circle(150% at 50% 50%)" }}
      exit={{ clipPath: "circle(0% at 50% 50%)", transition: { duration: 0.8, ease: [0.7, 0, 0.3, 1] } }}
    >
      <div className="lock-radar" aria-hidden>
        <span className="lock-sweep" />
        {Array.from({ length: 12 }, (_, i) => (
          <motion.span
            key={i}
            className="lock-sat"
            style={satPosition(i)}
            initial={{ opacity: 0, scale: 0 }}
            animate={i < sats ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          />
        ))}
        <span className={`lock-core ${locked ? "is-locked" : ""}`} />
      </div>
      <div className="lock-text">
        <p className="mono">{locked ? "SIGNAL LOCKED" : "ACQUIRING SATELLITES"}</p>
        <div className="lock-bar">
          <motion.span animate={{ scaleX: sats / 12 }} transition={{ ease: "linear", duration: 0.09 }} />
        </div>
        <p className="mono dim">
          {String(sats).padStart(2, "0")}/12 · {locked ? profile.coords : "searching…"}
        </p>
        <motion.h1 className="lock-name" initial={{ opacity: 0, y: 12 }} animate={locked ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, ease: EASE }}>
          {profile.name}
        </motion.h1>
      </div>
      <button className="lock-skip mono" onClick={onDone}>
        Skip intro
      </button>
    </motion.div>
  );
}

/* ---------- Thin route-coloured progress line along the top ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden />;
}

/* ---------- Top bar ---------- */
export function TopBar({ active }: { active: number }) {
  const { go, openPalette } = useActions();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`topbar ${scrolled ? "is-scrolled" : ""}`}
      initial={reduceMotion ? false : { y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
    >
      <a
        className="brand"
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          go("home");
        }}
      >
        <span className="brand-mark">ME</span>
        <span className="brand-text">
          <strong>{profile.name}</strong>
          <span className="mono">{profile.role}</span>
        </span>
      </a>

      <nav className="navpill" aria-label="Sections">
        {sections.slice(1).map((s, i) => {
          const on = active === i + 1;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={on ? "is-on" : ""}
              aria-current={on ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                go(s.id);
              }}
            >
              {on && <motion.span layoutId="nav-bubble" className="nav-bubble" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="nav-label">{s.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="topbar-actions">
        <button className="kbd-btn" onClick={openPalette} aria-label="Jump to a section (Ctrl K)">
          <Icon name="search" size={16} />
          <span>Where to?</span>
          <kbd>⌘K</kbd>
        </button>
        <a
          className="btn btn-small btn-primary hide-sm"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            go("contact");
          }}
        >
          Let's talk
        </a>
        <button className="icon-btn show-sm" onClick={openPalette} aria-label="Open menu">
          <Icon name="menu" />
        </button>
      </div>
    </motion.header>
  );
}

/* ---------- Route rail: the page as a GPS route, with a vehicle that follows the scroll ---------- */
export function RouteRail({ active }: { active: number }) {
  const { go } = useActions();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const top = useTransform(smooth, (v) => `${v * 100}%`);

  return (
    <nav className="rail" aria-label="Route through the page">
      <div className="rail-track">
        <motion.span className="rail-fill" style={{ scaleY: smooth }} />
        <motion.span className="rail-car" style={{ top }} aria-hidden>
          <span />
        </motion.span>
      </div>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id} style={cssVars({ "--at": `${(i / (sections.length - 1)) * 100}%` })}>
            <button className={`rail-stop ${i <= active ? "is-passed" : ""} ${i === active ? "is-on" : ""}`} onClick={() => go(s.id)} aria-label={`Go to ${s.label}`}>
              <span className="rail-dot" />
              <span className="rail-tip">
                <em className="mono">{s.n}</em> {s.label}
                <small>{s.hint}</small>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- "Where to?" palette: jump to a section or reach Matthew ---------- */
type PaletteItem = { id: string; label: string; hint: string; icon: IconName; run: () => void };

export function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { go } = useActions();
  const copy = useCopy();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(
    () => [
      ...sections.map((s) => ({ id: s.id, label: s.label, hint: `${s.n} · ${s.hint}`, icon: "pin" as IconName, run: () => go(s.id as SectionId) })),
      { id: "wa", label: "Message on WhatsApp", hint: profile.phone, icon: "whatsapp", run: () => window.open(whatsappLink(), "_blank", "noopener") },
      { id: "mail", label: "Send an email", hint: profile.email, icon: "mail", run: () => (window.location.href = mailLink()) },
      { id: "copy", label: "Copy email address", hint: "To clipboard", icon: "copy", run: () => copy(profile.email, "Email") },
      { id: "in", label: "Open LinkedIn", hint: profile.linkedinLabel, icon: "linkedin", run: () => window.open(profile.linkedin, "_blank", "noopener") },
    ],
    [go, copy],
  );

  const shown = items.filter((it) => `${it.label} ${it.hint}`.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setIndex(0);
    if (finePointer) window.setTimeout(() => input.current?.focus(), 40);
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const run = (it?: PaletteItem) => {
    if (!it) return;
    onClose();
    it.run();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette-veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Where to?"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIndex((i) => Math.min(shown.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter") {
                e.preventDefault();
                run(shown[index]);
              } else if (e.key === "Escape") onClose();
            }}
          >
            <div className="palette-search">
              <Icon name="pin" />
              <input ref={input} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Where to? Search sections or ways to reach Matthew" aria-label="Search" />
              <button className="icon-btn" onClick={onClose} aria-label="Close">
                <Icon name="close" size={18} />
              </button>
            </div>
            <ul className="palette-list">
              {shown.map((it, i) => (
                <li key={it.id}>
                  <button className={i === index ? "is-on" : ""} onMouseEnter={() => setIndex(i)} onClick={() => run(it)}>
                    <span className="palette-icon">
                      <Icon name={it.icon} size={18} />
                    </span>
                    <span className="palette-label">{it.label}</span>
                    <span className="palette-hint mono">{it.hint}</span>
                  </button>
                </li>
              ))}
              {shown.length === 0 && <li className="palette-empty">No route found. Try “projects” or “whatsapp”.</li>}
            </ul>
            <p className="palette-foot mono">
              <span>↑↓ move</span>
              <span>↵ go</span>
              <span>1–7 jump</span>
              <span>esc close</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Cursor: a dot plus a lagging ring that opens up over anything clickable ---------- */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!finePointer || reduceMotion) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!(e.target as HTMLElement).closest?.("a, button, input, textarea, [data-hover]"));
    };
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [x, y]);

  if (!finePointer || reduceMotion) return null;
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden />
      <motion.div className={`cursor-ring ${hover ? "is-hover" : ""} ${down ? "is-down" : ""}`} style={{ x: rx, y: ry }} aria-hidden />
    </>
  );
}

/* ---------- Floating WhatsApp button, shown once the hero is out of view ---------- */
export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="fab"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Matthew on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
        >
          <span className="fab-ring" aria-hidden />
          <Icon name="whatsapp" size={26} />
          <span className="fab-tip">Chat on WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
