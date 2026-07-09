import { motion } from "motion/react";
import Reveal from "./Reveal";

const BLADES = [
  {
    hue: "blade-blue",
    name: "The guardian's blade",
    body: "Blue sabers belong to warriors and protectors: bravery, discipline, and heroic resolve.",
  },
  {
    hue: "blade-red",
    name: "The Sith signature",
    body: "Red signals domination, anger, and corrupted power drawn from the dark side.",
  },
  {
    hue: "blade-green",
    name: "The sage's blade",
    body: "Green marks wisdom and a deeper connection to the Force, the blade of thoughtful masters.",
  },
];

export default function Sabers() {
  return (
    <section id="lightsabers" className="relative border-y border-white/8 bg-canvas-2">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
        <Reveal>
          <p className="eyebrow mb-7">Lightsaber lore</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="section-title max-w-[18ch]">
            An elegant weapon, for a more civilized age
          </h2>
        </Reveal>
        <div className="mt-20 grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-12">
          {BLADES.map((blade, i) => (
            <article key={blade.hue} className="blade-col">
              <div className="blade-line-wrap">
                {/* Ignition: the blade draws downward as the triptych enters. */}
                <motion.span
                  className={`blade-line ${blade.hue}`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.1, delay: i * 0.18, ease: [0.6, 0, 0.2, 1] }}
                />
              </div>
              <Reveal delay={0.15 + i * 0.12}>
                <h3 className="blade-name">{blade.name}</h3>
                <p className="blade-body">{blade.body}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
