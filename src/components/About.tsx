import { motion } from "framer-motion";
import { about, current, profile, services } from "../data";
import { EASE, Icon, Reveal, SectionHead, reduceMotion, spotlight } from "./ui";

const facts = [
  { k: "Experience", v: "1.5+ years" },
  { k: "Core stack", v: "React.js · Python · Node.js" },
  { k: "Current role", v: "Tech Support & Software Developer" },
  { k: "Education", v: "BE, Electronics & Communication" },
];

export function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <motion.figure
          className="portrait"
          initial={reduceMotion ? false : { opacity: 0, x: -40, rotate: -2 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="portrait-img">
            <img src={profile.portrait} alt="Matthew Edward in a black suit" width={1000} height={1000} loading="lazy" />
          </div>
          <figcaption className="portrait-tags">
            <span className="portrait-tag">
              <span className="portrait-pin">
                <Icon name="pin" size={18} />
              </span>
              <span>
                <small className="mono">Based in</small>
                <strong>{profile.base}</strong>
              </span>
            </span>
            <span className="portrait-tag">
              <span className="portrait-now-dot">
                <span className="live-dot" aria-hidden />
              </span>
              <span>
                <small className="mono">Now at</small>
                <strong>{current.company}</strong>
              </span>
            </span>
          </figcaption>
        </motion.figure>

        <div className="about-copy">
          <SectionHead
            n="02"
            kicker="About me"
            title={
              <>
                From circuits <span className="hl">to interfaces.</span>
              </>
            }
          />
          {about.map((p, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <p className="lead-p">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.15}>
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="mono">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <div className="container">
        <Reveal>
          <h3 className="sub-title">
            What I do <span className="mono dim">// 04 services</span>
          </h3>
        </Reveal>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} as="article" className="service card-spot" delay={i * 0.08}>
              <div className="service-inner" onPointerMove={spotlight}>
                <span className="service-icon">
                  <Icon name={s.icon} size={24} />
                </span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
                <span className="service-n mono">0{i + 1}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
