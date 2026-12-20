import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { mailLink, profile, sections, whatsappLink } from "../data";
import { EASE, Icon, Magnetic, Reveal, SectionHead, reduceMotion, spotlight, useActions, useCopy } from "./ui";

/* ---------- Destination: email and WhatsApp first, plus a message composer that opens either ---------- */
export function Contact() {
  const copy = useCopy();
  const { toast } = useActions();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const compose = () => {
    const who = name.trim() ? `Hi Matthew, I'm ${name.trim()}.` : "Hi Matthew,";
    return `${who}\n\n${message.trim()}`;
  };

  const send = (via: "whatsapp" | "email") => (e?: FormEvent) => {
    e?.preventDefault();
    if (!message.trim()) {
      toast("Add a short message first");
      return;
    }
    if (via === "whatsapp") window.open(whatsappLink(compose()), "_blank", "noopener");
    else window.location.href = mailLink(`Portfolio enquiry${name.trim() ? ` from ${name.trim()}` : ""}`, compose());
  };

  return (
    <section id="contact" className="section contact">
      <div className="contact-glow" aria-hidden />
      <div className="container">
        <SectionHead
          n="07"
          kicker="Contact"
          title={
            <>
              Let's build something <span className="hl">that moves.</span>
            </>
          }
          intro="Have a role, a project or a product that needs a fast, reliable web app? Message me on WhatsApp or send an email, whichever suits you."
        />

        <div className="contact-grid">
          <div className="channels">
            <Reveal>
              <a className="channel channel-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer" onPointerMove={spotlight}>
                <span className="channel-icon">
                  <Icon name="whatsapp" size={28} />
                </span>
                <span className="channel-text">
                  <small className="mono">WhatsApp</small>
                  <strong>{profile.phone}</strong>
                  <span>Tap to start a chat</span>
                </span>
                <Icon name="arrow" className="channel-arrow" />
              </a>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="channel channel-mail" onPointerMove={spotlight}>
                <a className="channel-main" href={mailLink()}>
                  <span className="channel-icon">
                    <Icon name="mail" size={28} />
                  </span>
                  <span className="channel-text">
                    <small className="mono">Email</small>
                    <strong className="break">{profile.email}</strong>
                    <span>Opens your mail app</span>
                  </span>
                </a>
                <button className="icon-btn channel-copy" onClick={() => copy(profile.email, "Email")} aria-label="Copy email address">
                  <Icon name="copy" size={18} />
                </button>
              </div>
            </Reveal>

            <div className="channel-row">
              <Reveal delay={0.12}>
                <a className="channel channel-small" href={profile.linkedin} target="_blank" rel="noopener noreferrer" onPointerMove={spotlight}>
                  <Icon name="linkedin" size={22} />
                  <span>LinkedIn</span>
                  <Icon name="external" size={16} className="channel-arrow" />
                </a>
              </Reveal>
              <Reveal delay={0.16}>
                <a className="channel channel-small" href={`tel:+${profile.phoneRaw}`} onPointerMove={spotlight}>
                  <Icon name="phone" size={22} />
                  <span>Call</span>
                  <Icon name="arrow" size={16} className="channel-arrow" />
                </a>
              </Reveal>
            </div>
          </div>

          <motion.form
            className="composer"
            onSubmit={send("whatsapp")}
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <div className="composer-head">
              <span className="mono">
                <span className="live-dot" aria-hidden /> Quick message
              </span>
              <span className="mono dim">Sent from your own app</span>
            </div>
            <label>
              <span className="mono">Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Priya from Acme" autoComplete="name" />
            </label>
            <label>
              <span className="mono">Message</span>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about the role or project…" rows={5} required />
            </label>
            <div className="composer-actions">
              <Magnetic>
                <button type="submit" className="btn btn-primary">
                  <Icon name="whatsapp" size={18} /> Send on WhatsApp
                </button>
              </Magnetic>
              <Magnetic>
                <button type="button" className="btn btn-ghost" onClick={send("email")}>
                  <Icon name="send" size={18} /> Send by email
                </button>
              </Magnetic>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { go } = useActions();
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-word" aria-hidden>
          Matthew Edward
        </p>
        <div className="footer-row">
          <p className="mono dim">© {new Date().getFullYear()} Matthew Edward · {profile.role} · {profile.base}</p>
          <nav className="footer-links" aria-label="Footer">
            {sections.slice(1).map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(s.id);
                }}
              >
                {s.label}
              </a>
            ))}
          </nav>
          <button className="btn btn-ghost btn-small" onClick={() => go("home")}>
            Back to start <Icon name="arrow" size={15} className="up" />
          </button>
        </div>
      </div>
    </footer>
  );
}
