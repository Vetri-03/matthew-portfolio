import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { marquee, profile, roles, stats, whatsappLink, mailLink } from "../data";
import { TrackingMap } from "./TrackingMap";
import { Counter, EASE, Icon, Magnetic, Reveal, cssVars, finePointer, reduceMotion, useActions } from "./ui";

/* ---------- Big name: each letter rises out of its line ---------- */
function NameLine({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`name-line ${className ?? ""}`} aria-hidden>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="name-ch"
          style={cssVars({ "--k": i, "--n": text.length })}
          initial={reduceMotion ? false : { y: "110%", rotate: 8 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.045 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ---------- Typewriter that cycles through Matthew's roles ---------- */
function RoleTicker() {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(reduceMotion ? roles[0].length : 0);
  const [deleting, setDeleting] = useState(false);
  const word = roles[i];

  useEffect(() => {
    if (reduceMotion) {
      const t = window.setTimeout(() => {
        const n = (i + 1) % roles.length;
        setI(n);
        setLen(roles[n].length);
      }, 2600);
      return () => window.clearTimeout(t);
    }
    let t: number;
    if (!deleting && len < word.length) t = window.setTimeout(() => setLen(len + 1), 55);
    else if (!deleting) t = window.setTimeout(() => setDeleting(true), 1700);
    else if (len > 0) t = window.setTimeout(() => setLen(len - 1), 28);
    else
      t = window.setTimeout(() => {
        setDeleting(false);
        setI((i + 1) % roles.length);
      }, 200);
    return () => window.clearTimeout(t);
  }, [len, deleting, word, i]);

  return (
    <span className="role-ticker">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden>{word.slice(0, len)}</span>
      <span className="caret" aria-hidden />
    </span>
  );
}

/* ---------- Photo, framed like a tracked unit on the map ---------- */
function PhotoFrame() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 16 });
  const tilt = finePointer && !reduceMotion;

  return (
    <motion.div
      className="photo-stage"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
      onPointerMove={(e) => {
        if (!tilt) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="photo-aura" aria-hidden />
      <div className="photo-orbit orbit-a" aria-hidden>
        <span className="orbit-sat" />
      </div>
      <div className="photo-orbit orbit-b" aria-hidden>
        <span className="orbit-sat coral" />
      </div>

      <motion.div className="photo-tilt" style={tilt ? { rotateX, rotateY } : undefined}>
        <div className="photo-card">
          <img src={profile.photo} alt="Matthew Edward in a navy suit and maroon shirt" width={1137} height={1200} fetchPriority="high" />
        </div>
        <span className="bracket tl" aria-hidden />
        <span className="bracket tr" aria-hidden />
        <span className="bracket bl" aria-hidden />
        <span className="bracket br" aria-hidden />
      </motion.div>

      <p className="photo-caption">
        <strong>{profile.name}</strong>
        <span className="mono">{profile.role}</span>
      </p>
    </motion.div>
  );
}

export function Hero() {
  const { go } = useActions();

  return (
    <section id="home" className="hero">
      <TrackingMap />
      <div className="hero-vignette" aria-hidden />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p className="status-pill" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <span className="live-dot" aria-hidden />
            Currently at Xenovex Technologies
          </motion.p>

          <h1 className="hero-name">
            <span className="sr-only">{profile.name}</span>
            <NameLine text={profile.first} delay={0.15} />
            <NameLine text={profile.last} delay={0.4} className="name-gradient" />
          </h1>

          <motion.p className="hero-role" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }}>
            <span className="hero-role-label mono">Role //</span> <RoleTicker />
          </motion.p>

          <motion.p className="hero-pitch" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7, ease: EASE }}>
            {profile.pitch}
          </motion.p>

          <motion.div className="hero-ctas" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7, ease: EASE }}>
            <Magnetic>
              <a
                className="btn btn-primary"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  go("projects");
                }}
              >
                See my work <Icon name="arrow" size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={mailLink()}>
                <Icon name="mail" size={18} /> Email
              </a>
            </Magnetic>
          </motion.div>

          <motion.p className="hero-meta mono" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.6 }}>
            <Icon name="pin" size={15} /> {profile.base}
          </motion.p>
        </div>

        <PhotoFrame />
      </div>

      <button className="scroll-cue mono" onClick={() => go("about")}>
        <span className="scroll-cue-line" aria-hidden />
        Scroll to start the route
      </button>
    </section>
  );
}

export function Stats() {
  return (
    <section className="stats-band" aria-label="At a glance">
      <div className="container stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} className="stat" delay={i * 0.08}>
            <p className="stat-value">
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <p className="stat-label">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {row.map((m, i) => (
          <span key={i}>
            {m}
            <i />
          </span>
        ))}
      </div>
      <div className="marquee-track reverse">
        {row
          .slice()
          .reverse()
          .map((m, i) => (
            <span key={i}>
              {m}
              <i />
            </span>
          ))}
      </div>
    </div>
  );
}
