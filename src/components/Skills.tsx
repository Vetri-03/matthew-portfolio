import { useState } from "react";
import { orbits, skillGroups, type SkillGroupId } from "../data";
import { Reveal, SectionHead, cssVars, spotlight } from "./ui";

/* ---------- Satellites: Matthew's skills orbit him; hovering a group lights its satellites ---------- */
export function Skills() {
  const [focus, setFocus] = useState<SkillGroupId | null>(null);

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHead
          n="05"
          kicker="Skills"
          title={
            <>
              The satellites <span className="hl">I run on.</span>
            </>
          }
          intro="Hover a group to see where it sits in the orbit. Frontend in the inner ring, backend in the middle, AI and support on the outside."
        />

        <div className="skills-grid">
          <Reveal className="orbit-wrap">
            <div className={`orbit ${focus ? "has-focus" : ""}`} onMouseLeave={() => setFocus(null)}>
              <div className="orbit-core">
                <span className="orbit-core-mark">ME</span>
                <span className="mono">core</span>
              </div>
              {orbits.map((ring, ri) => (
                <div
                  key={ri}
                  className="ring"
                  style={cssVars({ "--r": ring.r, "--speed": `${ring.speed}s`, "--dir": ri % 2 ? "reverse" : "normal", "--cdir": ri % 2 ? "normal" : "reverse" })}
                >
                  {ring.items.map((it, i) => (
                    <div key={it.label} className="sat-arm" style={cssVars({ "--a": `${(i / ring.items.length) * 360 + ri * 25}deg` })}>
                      <span className="sat-pos">
                        <button
                          className={`sat-chip g-${it.group} ${focus === it.group ? "is-on" : ""}`}
                          onMouseEnter={() => setFocus(it.group)}
                          onFocus={() => setFocus(it.group)}
                          onBlur={() => setFocus(null)}
                        >
                          {it.label}
                        </button>
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>

          <div className="groups">
            {skillGroups.map((g, i) => (
              <Reveal key={g.id} delay={i * 0.06}>
                <article
                  className={`group g-${g.id} ${focus === g.id ? "is-on" : ""} ${focus && focus !== g.id ? "is-dim" : ""}`}
                  tabIndex={0}
                  onMouseEnter={() => setFocus(g.id)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(g.id)}
                  onBlur={() => setFocus(null)}
                  onPointerMove={spotlight}
                >
                  <header>
                    <h3>{g.title}</h3>
                    <span className="mono dim">{String(g.items.length).padStart(2, "0")}</span>
                  </header>
                  <div className="tags">
                    {g.items.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
