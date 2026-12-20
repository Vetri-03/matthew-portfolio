import { certifications, education } from "../data";
import { Icon, Reveal, SectionHead, spotlight } from "./ui";

export function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHead
          n="06"
          kicker="Education"
          title={
            <>
              Checkpoints <span className="hl">cleared.</span>
            </>
          }
          intro="An electronics engineer by training, which is why PCBs, drones and embedded systems sit next to React in the toolkit."
        />

        <div className="edu">
          {education.map((e, i) => (
            <Reveal key={e.degree} className="edu-card" delay={i * 0.1}>
              <div className="edu-inner" onPointerMove={spotlight}>
                <span className="edu-flag">
                  <Icon name="cap" size={22} />
                </span>
                <p className="mono edu-period">{e.period}</p>
                <h3>{e.degree}</h3>
                <p className="edu-school">{e.school}</p>
                <span className="edu-check mono">Checkpoint {String(education.length - i).padStart(2, "0")} ✓</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="sub-title">
            Certifications <span className="mono dim">// {String(certifications.length).padStart(2, "0")} earned</span>
          </h3>
        </Reveal>
        <div className="certs">
          {certifications.map((c, i) => (
            <Reveal key={c.title} className="cert" delay={(i % 3) * 0.07}>
              <div className="cert-inner" onPointerMove={spotlight}>
                <span className="cert-icon">
                  <Icon name="badge" size={22} />
                </span>
                <span>
                  <small className="mono">{c.tag}</small>
                  <strong>{c.title}</strong>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
