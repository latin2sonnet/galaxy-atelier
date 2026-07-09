/**
 * Scroll choreography. Lenis drives smooth scrolling through GSAP's ticker;
 * ScrollTrigger handles the cinematic work: hero entrance, the pinned
 * horizontal character gallery, saber ignitions, the timeline progress line,
 * and section reveals. Everything degrades to a static page under
 * prefers-reduced-motion via gsap.matchMedia.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function initMotion(): () => void {
  const mm = gsap.matchMedia();
  let lenis: Lenis | null = null;
  let tickerFn: ((time: number) => void) | null = null;

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // --- Smooth scroll (Lenis + ScrollTrigger integration) ---
    lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    tickerFn = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Anchor links route through Lenis so navigation stays smooth.
    const onAnchorClick = (event: Event) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const target = document.querySelector<HTMLElement>(anchor.hash);
      if (!target) return;
      event.preventDefault();
      lenis?.scrollTo(target, { offset: -64 });
    };
    document.addEventListener("click", onAnchorClick);

    // --- Hero entrance: reveal in reading order (hierarchy) ---
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .to('[data-hero="eyebrow"]', { opacity: 1, duration: 0.8, delay: 0.15 })
      .to('[data-hero="line"]', { opacity: 1, y: 0, duration: 1.1, stagger: 0.14, ease: "power4.out" }, "-=0.5")
      .to('[data-hero="sub"]', { opacity: 1, duration: 0.9 }, "-=0.55")
      .to('[data-hero="cta"]', { opacity: 1, duration: 0.9 }, "-=0.6");

    // Hero drifts up and fades as the visitor leaves it (state transition).
    gsap.to("#hero > div", {
      opacity: 0,
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom 35%",
        scrub: true,
      },
    });

    return () => {
      document.removeEventListener("click", onAnchorClick);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      lenis = null;
    };
  });

  // --- Horizontal character gallery (desktop, motion allowed) ---
  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    const wrap = document.querySelector<HTMLElement>("#icons-wrap");
    const track = document.querySelector<HTMLElement>("#icons-track");
    if (!wrap || !track) return;

    // Walking a portrait gallery: vertical scroll pans across the four icons.
    const pan = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: wrap,
        start: "top top",
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    // Each portrait's text settles into place as its panel arrives.
    gsap.utils.toArray<HTMLElement>(".icon-panel").forEach((panel) => {
      gsap.from(panel.children, {
        opacity: 0,
        y: 36,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: panel,
          containerAnimation: pan,
          start: "left 75%",
        },
      });
    });
  });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // --- Section reveals (hierarchy: content enters as it is read) ---
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
    });

    // --- Saber ignition: blades draw downward as the triptych enters ---
    gsap.utils.toArray<HTMLElement>(".blade-line").forEach((blade, i) => {
      gsap.to(blade, {
        scaleY: 1,
        duration: 1.1,
        delay: i * 0.15,
        ease: "power2.inOut",
        scrollTrigger: { trigger: "#lightsabers", start: "top 65%", once: true },
      });
    });

    // --- Timeline: gold line grows with reading progress (storytelling) ---
    gsap.fromTo(
      "#timeline-progress",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#timeline",
          start: "top 60%",
          end: "bottom 75%",
          scrub: true,
        },
      },
    );
  });

  // Mobile panels are stacked vertically; simple reveals only (handled by
  // the generic [data-reveal] pass on panels' parents). Character panel
  // children still need visibility on mobile since the horizontal pass
  // never runs there; ensure they are not left hidden.
  mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray<HTMLElement>(".icon-panel").forEach((panel) => {
      gsap.from(panel.children, {
        opacity: 0,
        y: 28,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: panel, start: "top 80%", once: true },
      });
    });
  });

  return () => {
    mm.revert();
  };
}
