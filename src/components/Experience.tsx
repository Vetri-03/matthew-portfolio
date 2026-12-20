import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { current, route } from "../data";
import { EASE, Icon, Reveal, SectionHead, reduceMotion, spotlight } from "./ui";

/** Cards slide in from their side only when the route runs down the middle (wide screens). */
const sideBySide = typeof window !== "undefined" && window.matchMedia("(min-width: 861px)").matches;

/* ---------- The live card: Xenovex, with every role Matthew holds there today ---------- */
function CurrentStop() {
  return (
    <Reveal className="now-card">
      <div className="now-inner" onPointerMove={spotlight}>
        <div className="now-map" aria-hidden>
          <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMid slice">
            <path id="now-road" d="M-10 90 C 80 20, 160 110, 250 60 S 420 10, 470 70 S 560 100, 610 30" />
            <circle r="4">{!reduceMotion && <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="M-10 90 C 80 20, 160 110, 250 60 S 420 10, 470 70 S 560 100, 610 30" />}</circle>
          </svg>
        </div>

        <header className="now-head">
          <div>
            <p className="now-badge mono">
              <span className="live-dot" aria-hidden /> Live · current position
            </p>
            <h3 className="now-company">{current.company}</h3>
            <p className="now-headline">{current.headline}</p>
          </div>
          <p className="now-period mono">{current.period}</p>
        </header>

        <div className="now-roles">
          {current.blocks.map((b, i) => (
            <motion.article
              key={`${b.title}-${b.project}`}
              className="now-role"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.12 }}
            >
              <span className="now-role-icon">
                <Icon name={b.icon} size={22} />
              </span>
              <p className="now-project mono">{b.project}</p>
              <h4>{b.title}</h4>
              <ul>
                {b.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function Experience() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const carTop = useTransform(fill, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHead
          n="03"
          kicker="Experience"
          title={
            <>
              Every stop on <span className="hl">the route.</span>
            </>
          }
          intro="From internships building React frontends and Python APIs, to RAG agents at Zaalima, to tech support and software development on live projects today."
        />

        <CurrentStop />

        <div className="route" ref={track}>
          <div className="route-line" aria-hidden>
            <motion.span className="route-fill" style={{ scaleY: fill }} />
            <motion.span className="route-car" style={{ top: carTop }}>
              <span />
            </motion.span>
          </div>
          <p className="route-end route-end-top mono">Earlier stops</p>

          <ol className="route-stops">
            {route.map((r, i) => (
              <li key={r.company} className={`route-stop ${i % 2 ? "is-right" : "is-left"}`}>
                <motion.span
                  className="route-dot"
                  aria-hidden
                  initial={reduceMotion ? false : { scale: 0.4, opacity: 0.4 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ margin: "-40% 0px -40% 0px" }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                />
                <motion.article
                  className="route-card"
                  onPointerMove={spotlight}
                  initial={reduceMotion ? false : sideBySide ? { opacity: 0, x: i % 2 ? 50 : -50 } : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <p className="route-period mono">
                    {r.period}
                    {r.intern && <span className="intern-chip">Internship</span>}
                  </p>
                  <h3>{r.role}</h3>
                  <p className="route-company">@ {r.company}</p>
                  <ul>
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {r.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </li>
            ))}
          </ol>
          <p className="route-end route-end-bottom mono">
            <Icon name="pin" size={14} /> Start · Apr 2025
          </p>
        </div>
      </div>
    </section>
  );
}
