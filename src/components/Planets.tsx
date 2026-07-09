import { motion } from "motion/react";
import type { ReactNode } from "react";

interface Planet {
  name: string;
  body: string;
  offset: string;
  art: ReactNode;
}

const PLANETS: Planet[] = [
  {
    name: "Tatooine",
    body: "Twin suns, endless dunes, hidden destinies. Where legends begin in the most unlikely places.",
    offset: "md:mt-0",
    art: (
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" aria-hidden="true">
        <circle cx="86" cy="104" r="58" stroke="#c9a96a" strokeOpacity="0.8" strokeWidth="1" />
        <path d="M34 122 h104 M40 138 h92 M52 154 h68" stroke="#c9a96a" strokeOpacity="0.35" strokeWidth="0.75" />
        <circle cx="150" cy="46" r="12" stroke="#e3c992" strokeOpacity="0.9" strokeWidth="1" />
        <circle cx="176" cy="66" r="7" stroke="#e3c992" strokeOpacity="0.6" strokeWidth="1" />
      </svg>
    ),
  },
  {
    name: "Hoth",
    body: "A frozen battlefield of desperate rebellion, towering walkers, and the saga's starkest stand.",
    offset: "md:mt-20",
    art: (
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="62" stroke="#c9a96a" strokeOpacity="0.8" strokeWidth="1" />
        <path d="M52 84 h96 M46 100 h108 M52 116 h96 M64 132 h72" stroke="#c9a96a" strokeOpacity="0.3" strokeWidth="0.75" />
        <path d="M100 38 v-14 M100 176 v-14 M38 100 h-14 M176 100 h-14" stroke="#e3c992" strokeOpacity="0.5" strokeWidth="0.75" />
      </svg>
    ),
  },
  {
    name: "Coruscant",
    body: "The glittering city-planet at the center of galactic politics, power, and the fall of institutions.",
    offset: "md:mt-40",
    art: (
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="62" stroke="#c9a96a" strokeOpacity="0.8" strokeWidth="1" />
        <g fill="#e3c992">
          <circle cx="76" cy="78" r="1.4" />
          <circle cx="98" cy="70" r="1.1" />
          <circle cx="120" cy="82" r="1.4" />
          <circle cx="86" cy="98" r="1.1" />
          <circle cx="110" cy="104" r="1.4" />
          <circle cx="128" cy="116" r="1.1" />
          <circle cx="72" cy="118" r="1.4" />
          <circle cx="94" cy="128" r="1.1" />
          <circle cx="60" cy="96" r="1.1" />
          <circle cx="136" cy="94" r="1.1" />
        </g>
        <ellipse cx="100" cy="100" rx="88" ry="30" stroke="#c9a96a" strokeOpacity="0.25" strokeWidth="0.75" />
      </svg>
    ),
  },
];

export default function Planets() {
  return (
    <section id="planets" className="relative mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
      <motion.h2
        className="section-title max-w-[16ch]"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        Worlds worth the crossing
      </motion.h2>
      <div className="mt-16 grid grid-cols-1 gap-16 md:mt-24 md:grid-cols-3 md:gap-10">
        {PLANETS.map((planet, i) => (
          <motion.figure
            key={planet.name}
            className={`planet-card ${planet.offset}`}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="planet-frame"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
            >
              {planet.art}
            </motion.div>
            <figcaption>
              <h3 className="planet-name">{planet.name}</h3>
              <p className="planet-body">{planet.body}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
