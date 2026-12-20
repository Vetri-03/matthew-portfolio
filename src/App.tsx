import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Cursor, Palette, RouteRail, ScrollProgress, SignalLock, TopBar, WhatsAppFab } from "./components/Chrome";
import { Hero, Marquee, Stats } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Contact, Footer } from "./components/Contact";
import { ActionsContext, reduceMotion, useToasts } from "./components/ui";
import { sections, type SectionId } from "./data";

/** The signal-lock intro plays once per visit, and never for reduced motion or deep links. */
function introSeen() {
  if (reduceMotion || sections.some((s) => `#${s.id}` === window.location.hash && s.id !== "home")) return true;
  try {
    return sessionStorage.getItem("me-intro") === "1";
  } catch {
    return false;
  }
}

/** The section whose top has passed 40% of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let i = 0;
      sections.forEach((s, k) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) i = k;
      });
      // At the very bottom the last section counts as reached, even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) i = sections.length - 1;
      setActive(i);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

export default function App() {
  const [booted, setBooted] = useState(introSeen);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const active = useActiveSection();
  const { toast, view: toasts } = useToasts();

  const go = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    setPaletteOpen(false);
    try {
      window.history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
    } catch {
      /* sandboxed */
    }
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }, []);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const actions = useMemo(() => ({ go, openPalette, toast }), [go, openPalette, toast]);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem("me-intro", "1");
    } catch {
      /* sandboxed */
    }
    setBooted(true);
  }, []);

  // A deep link (#projects, #contact …) opens at that section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (sections.some((s) => s.id === id)) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!booted) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        return setPaletteOpen((o) => !o);
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable=true]")) return;
      if (e.key === "Escape") return setPaletteOpen(false);
      if (document.querySelector(".modal")) return;
      if (e.key === "/") {
        e.preventDefault();
        return setPaletteOpen(true);
      }
      const n = Number(e.key);
      if (n >= 1 && n <= sections.length) go(sections[n - 1].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, booted]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", paletteOpen || !booted);
  }, [paletteOpen, booted]);

  return (
    <MotionConfig reducedMotion="user">
      <ActionsContext.Provider value={actions}>
        <a className="skip" href="#projects">
          Skip to the projects
        </a>
        <ScrollProgress />
        <TopBar active={active} />
        <RouteRail active={active} />
        <main>
          {booted && <Hero />}
          {!booted && <section id="home" className="hero" />}
          <Stats />
          <Marquee />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
        <Palette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        <WhatsAppFab />
        <Cursor />
        {toasts}
        <AnimatePresence>{!booted && <SignalLock key="lock" onDone={finishIntro} />}</AnimatePresence>
      </ActionsContext.Provider>
    </MotionConfig>
  );
}
