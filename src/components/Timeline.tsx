import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

const ERAS = [
  {
    kicker: "The fall of the Republic",
    title: "Prequel era",
    body: "Political tension, the Clone Wars, and the tragic fall of Anakin Skywalker reshape the galaxy forever.",
    indent: "",
  },
  {
    kicker: "The rebellion",
    title: "Original era",
    body: "A ragtag alliance stands against an Empire at its height, and hope travels farther than any fleet.",
    indent: "md:ml-24",
  },
  {
    kicker: "Legacy and renewal",
    title: "Sequel era",
    body: "Old legends return, new heroes emerge, and the battle between darkness and light continues.",
    indent: "md:ml-48",
  },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // The gold line grows with reading progress through the three eras.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 75%",
            scrub: true,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={sectionRef} className="relative">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
        <Reveal>
          <h2 className="section-title">The saga, in three movements</h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-[1px_1fr] gap-8 md:mt-20 md:gap-16">
          <div className="relative w-px bg-white/10">
            <span ref={progressRef} className="absolute left-0 top-0 h-full w-px origin-top bg-gold" />
          </div>
          <div className="grid grid-cols-1 gap-16 md:gap-24">
            {ERAS.map((era, i) => (
              <Reveal key={era.title} className={era.indent} delay={i * 0.08}>
                <article className="era">
                  <p className="era-kicker">{era.kicker}</p>
                  <h3 className="era-title">{era.title}</h3>
                  <p className="era-body">{era.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
