import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [
  {
    role: "Jedi",
    name: ["Luke", "Skywalker"],
    body: "A farm boy turned galactic hero. Luke is the belief that redemption is always possible.",
  },
  {
    role: "Princess of Alderaan",
    name: ["Leia", "Organa"],
    body: "Fearless, sharp, compassionate. The rebellion's strongest leader and its most enduring symbol.",
  },
  {
    role: "Smuggler",
    name: ["Han", "Solo"],
    body: "Charming, reckless, loyal when it matters most. Grit and heart on every mission.",
  },
  {
    role: "Sith Lord",
    name: ["Darth", "Vader"],
    body: "Cinema's most iconic villain. The center of the saga's tragedy, power, and redemption.",
  },
];

/**
 * Pinned horizontal gallery: vertical scroll pans across the four portraits
 * like walking past paintings. Collapses to a vertical stack under 768px.
 */
export default function IconsGallery() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const wrap = wrapRef.current;
      const track = trackRef.current;
      if (!wrap || !track) return;

      const distance = () => track.scrollWidth - window.innerWidth;
      const pan = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Each portrait's text settles into place as its panel slides in.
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

    // Below 768px the gallery stacks vertically; each portrait's text rises
    // into place as it scrolls into view, matching the desktop pan reveals.
    mm.add("(max-width: 767px)", () => {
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

    return () => mm.revert();
  }, []);

  return (
    <section id="characters" className="relative">
      <div className="mx-auto max-w-[1400px] px-5 pt-28 pb-10 md:px-10 md:pt-36">
        <Reveal>
          <h2 className="section-title">The icons</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-[52ch] font-light leading-relaxed text-mist">
            Four figures whose choices shaped the fate of the galaxy, hung here like portraits in a
            private gallery.
          </p>
        </Reveal>
      </div>
      <div ref={wrapRef} className="relative overflow-hidden">
        <div ref={trackRef} className="flex flex-col md:h-[100dvh] md:flex-row md:items-stretch">
          {ICONS.map((icon) => (
            <article key={icon.role} className="icon-panel">
              <p className="icon-role">{icon.role}</p>
              <h3 className="icon-name">
                {icon.name[0]}
                <br />
                {icon.name[1]}
              </h3>
              <p className="icon-body">{icon.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
