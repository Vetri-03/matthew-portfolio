import { useCallback, useEffect, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Project, type Visual } from "../data";
import { EASE, Icon, Reveal, SectionHead, finePointer, reduceMotion } from "./ui";

/* ---------- One small animated drawing per project ---------- */
const ROAD = "M10 140 C 60 140, 70 60, 130 70 S 190 150, 240 110 S 290 40, 310 40";

export function ProjectVisual({ kind }: { kind: Visual }) {
  switch (kind) {
    case "call":
      return (
        <svg viewBox="0 0 320 180" className="viz viz-call" aria-hidden>
          <circle cx="60" cy="100" r="26" className="viz-ring" />
          <circle cx="60" cy="100" r="26" className="viz-ring r2" />
          <circle cx="60" cy="100" r="26" className="viz-phone-bg" />
          <path
            transform="translate(45.6 85.6) scale(1.2)"
            className="viz-phone"
            d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
          />
          {[14, 30, 46, 24, 54, 36, 18, 42, 22, 12].map((h, i) => (
            <rect key={i} x={108 + i * 9} y={100 - h / 2} width="4" height={h} rx="2" className="viz-wave" style={{ animationDelay: `${i * -0.17}s` }} />
          ))}
          <path d="M204 100 L 218 100" className="viz-flow" />
          <g transform="translate(224 54)">
            <rect width="78" height="92" rx="8" className="viz-doc" />
            <text x="12" y="20" className="viz-text strong">TICKET</text>
            {[38, 56, 74].map((y, i) => (
              <g key={y}>
                <path d={`M12 ${y} l4 4 l7 -8`} className={`viz-check c${i}`} />
                <line x1="30" y1={y} x2={i === 1 ? 56 : 66} y2={y} className="viz-doc-line" />
              </g>
            ))}
          </g>
          <g transform="translate(18 18)">
            <rect width="112" height="22" rx="6" className="viz-label" />
            <circle cx="12" cy="11" r="3.5" className="viz-live" />
            <text x="22" y="15" className="viz-text">AI CALL AGENT</text>
          </g>
        </svg>
      );
    case "tracking":
      return (
        <svg viewBox="0 0 320 180" className="viz viz-tracking" aria-hidden>
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="180" className="viz-grid" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40 + 10} x2="320" y2={i * 40 + 10} className="viz-grid" />
          ))}
          <path d={ROAD} className="viz-road" />
          <path d={ROAD} className="viz-road-live" />
          <circle cx="310" cy="40" r="5" className="viz-pin" />
          <circle cx="310" cy="40" r="5" className="viz-ping" />
          <g className="viz-car">
            <circle r="9" className="viz-car-halo" />
            <circle r="4.5" className="viz-car-dot" />
            {!reduceMotion && <animateMotion dur="6s" repeatCount="indefinite" path={ROAD} />}
          </g>
          <g transform="translate(18 18)">
            <rect width="112" height="22" rx="6" className="viz-label" />
            <circle cx="12" cy="11" r="3.5" className="viz-live" />
            <text x="22" y="15" className="viz-text">LIVE TRACKING</text>
          </g>
        </svg>
      );
    case "rag":
      return (
        <svg viewBox="0 0 320 180" className="viz viz-rag" aria-hidden>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${22 + i * 8} ${36 + i * 30})`}>
              <rect width="58" height="44" rx="6" className="viz-doc" />
              <line x1="10" y1="14" x2="46" y2="14" className="viz-doc-line" />
              <line x1="10" y1="23" x2="40" y2="23" className="viz-doc-line" />
              <line x1="10" y1="32" x2="44" y2="32" className="viz-doc-line" />
            </g>
          ))}
          <path d="M95 60 C 125 60, 125 90, 150 90 M100 95 L150 90 M105 125 C 125 125, 125 90, 150 90" className="viz-flow" />
          <polygon points="170,66 191,78 191,102 170,114 149,102 149,78" className="viz-core" />
          <text x="170" y="94" textAnchor="middle" className="viz-text strong">RAG</text>
          <path d="M193 90 L 222 90" className="viz-flow" />
          <g transform="translate(226 56)">
            <rect width="80" height="58" rx="12" className="viz-bubble" />
            <line x1="12" y1="18" x2="64" y2="18" className="viz-type t1" />
            <line x1="12" y1="30" x2="56" y2="30" className="viz-type t2" />
            <line x1="12" y1="42" x2="44" y2="42" className="viz-type t3" />
          </g>
        </svg>
      );
    case "ats":
      return (
        <svg viewBox="0 0 320 180" className="viz viz-ats" aria-hidden>
          <g transform="translate(40 22)">
            <rect width="104" height="136" rx="8" className="viz-doc" />
            <circle cx="22" cy="24" r="10" className="viz-avatar" />
            <line x1="40" y1="20" x2="88" y2="20" className="viz-doc-line strong" />
            <line x1="40" y1="30" x2="74" y2="30" className="viz-doc-line" />
            {[52, 66, 80, 94, 108].map((y, i) => (
              <g key={y}>
                <path d={`M14 ${y} l4 4 l7 -8`} className={`viz-check c${i}`} />
                <line x1="32" y1={y} x2={78 + (i % 2) * 10} y2={y} className="viz-doc-line" />
              </g>
            ))}
          </g>
          <g transform="translate(232 90)">
            <circle r="46" className="viz-gauge-bg" />
            <circle r="46" className="viz-gauge" transform="rotate(-90)" />
            <text y="-2" textAnchor="middle" className="viz-text big">ATS</text>
            <text y="16" textAnchor="middle" className="viz-text">MATCH</text>
          </g>
        </svg>
      );
    case "extension":
      return (
        <svg viewBox="0 0 320 180" className="viz viz-ext" aria-hidden>
          <g transform="translate(20 34)">
            <rect width="170" height="112" rx="10" className="viz-term" />
            <circle cx="16" cy="14" r="4" className="viz-dot-r" />
            <circle cx="30" cy="14" r="4" className="viz-dot-y" />
            <circle cx="44" cy="14" r="4" className="viz-dot-g" />
            <clipPath id="ext-clip">
              <rect x="14" y="36" width="150" height="20" className="viz-typing" />
            </clipPath>
            <text x="16" y="51" className="viz-text term" clipPath="url(#ext-clip)">
              &gt; build a tab manager
            </text>
            <line x1="16" y1="72" x2="120" y2="72" className="viz-doc-line" />
            <line x1="16" y1="86" x2="96" y2="86" className="viz-doc-line" />
          </g>
          <path d="M200 90 L 228 90" className="viz-flow" />
          <g transform="translate(240 56)" className="viz-puzzle">
            <path d="M8 14 h14 a8 8 0 1 1 16 0 h14 v14 a8 8 0 1 1 0 16 v14 h-44 Z" />
          </g>
        </svg>
      );
    case "hours":
      return (
        <svg viewBox="0 0 320 180" className="viz viz-hours" aria-hidden>
          {[54, 92, 70, 118, 84, 104, 46].map((hgt, i) => (
            <g key={i} transform={`translate(${28 + i * 30} 0)`}>
              <rect x="0" y={150 - hgt} width="18" height={hgt} rx="5" className={`viz-bar b${i}`} />
              <text x="9" y="168" textAnchor="middle" className="viz-text">
                {"MTWTFSS"[i]}
              </text>
            </g>
          ))}
          <g transform="translate(270 54)">
            <circle r="30" className="viz-clock" />
            <line x1="0" y1="0" x2="0" y2="-20" className="viz-hand long" />
            <line x1="0" y1="0" x2="13" y2="0" className="viz-hand short" />
            <circle r="3" className="viz-car-dot" />
          </g>
        </svg>
      );
    case "pcb":
      return (
        <svg viewBox="0 0 320 180" className="viz viz-pcb" aria-hidden>
          <rect x="18" y="16" width="284" height="148" rx="10" className="viz-board" />
          <path d="M40 50 H120 V90 H180 M60 140 V110 H140 V60 H220 V40 H280 M200 140 V110 H270 V80" className="viz-trace" />
          {[
            [100, 36, 34, 22],
            [160, 76, 40, 28],
            [232, 98, 46, 24],
            [44, 98, 30, 30],
            [240, 30, 28, 20],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="3" className="viz-chip" />
          ))}
          {[
            [40, 50],
            [60, 140],
            [200, 140],
            [280, 40],
            [270, 80],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" className="viz-via" />
          ))}
          <line x1="18" y1="0" x2="302" y2="0" className="viz-scan" />
          <g className="viz-box">
            <rect x="152" y="68" width="56" height="44" rx="4" />
            <rect x="152" y="54" width="44" height="14" rx="3" className="viz-box-tag" />
            <text x="157" y="64.5" className="viz-text tag">FAULT</text>
          </g>
        </svg>
      );
  }
}

function tilt(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
  if (finePointer && !reduceMotion) {
    el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
  }
}

function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function ProjectModal({ project, onClose, onStep }: { project: Project; onClose: () => void; onStep: (dir: 1 | -1) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [onClose, onStep]);

  return (
    <motion.div className="modal-veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.article
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close" autoFocus>
          <Icon name="close" />
        </button>
        <AnimatePresence mode="wait">
          <motion.div key={project.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
            <div className="modal-visual">
              <ProjectVisual kind={project.visual} />
            </div>
            <div className="modal-body">
              <p className="mono dim">
                <span className="project-period">{project.period}</span>
                {project.live && (
                  <span className="live-chip">
                    <span className="live-dot" aria-hidden /> Live
                  </span>
                )}
                <span>{project.where}</span>
              </p>
              <h3>{project.title}</h3>
              <p className="modal-summary">{project.summary}</p>
              <ul className="ticks">
                {project.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="tags">
                {project.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="modal-nav">
          <button className="btn btn-ghost btn-small" onClick={() => onStep(-1)}>
            <Icon name="arrow" size={16} className="flip" /> Previous
          </button>
          <button className="btn btn-ghost btn-small" onClick={() => onStep(1)}>
            Next <Icon name="arrow" size={16} />
          </button>
        </div>
      </motion.article>
    </motion.div>
  );
}

/**
 * The first project spans the whole row. The rest sit three to a row; when the last row
 * would be short, its cards widen to fill it.
 */
function cellSize(i: number) {
  if (i === 0) return "is-wide";
  const rest = projects.length - 1;
  const tail = rest % 3;
  if (tail === 1 && i === projects.length - 1) return "is-wide";
  if (tail === 2 && i >= projects.length - 2) return "is-half";
  return "";
}

export function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + projects.length) % projects.length)), []);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHead
          n="04"
          kicker="Projects"
          title={
            <>
              Landmarks <span className="hl">I've built.</span>
            </>
          }
          intro="Newest first: an AI call agent, live tracking, RAG agents, AI résumé tools and computer vision on circuit boards. Click any card for the details."
        />

        <div className="bento">
          {projects.map((p, i) => (
            <Reveal key={p.id} className={`bento-cell ${cellSize(i)}`} delay={(i % 3) * 0.08}>
              <button className="project" onPointerMove={tilt} onPointerLeave={untilt} onClick={() => setOpen(i)} aria-label={`${p.title}: open details`}>
                <span className="project-glow" aria-hidden />
                <span className="project-visual">
                  <ProjectVisual kind={p.visual} />
                </span>
                <span className="project-body">
                  <span className="project-meta mono">
                    <span className="project-period">{p.period}</span>
                    {p.live && (
                      <span className="live-chip">
                        <span className="live-dot" aria-hidden /> Live
                      </span>
                    )}
                    <span className="project-where">{p.where}</span>
                  </span>
                  <span className="project-title">{p.title}</span>
                  <span className="project-summary">{p.summary}</span>
                  <span className="tags">
                    {p.tags.slice(0, 4).map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </span>
                  <span className="project-open mono">
                    View details <Icon name="arrow" size={15} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{open !== null && <ProjectModal project={projects[open]} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  );
}
