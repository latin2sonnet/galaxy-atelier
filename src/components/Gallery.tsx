import { motion } from "motion/react";
import Reveal from "./Reveal";

const PLATES = [
  { tone: "plate-a", caption: "Jedi Temple", span: "md:col-span-2" },
  { tone: "plate-b", caption: "X-Wing Squadron", span: "md:col-span-2" },
  { tone: "plate-c", caption: "Sith Power", span: "md:col-span-2" },
  { tone: "plate-d", caption: "Desert Adventure", span: "md:col-span-3" },
  { tone: "plate-e", caption: "Battle Across the Stars", span: "md:col-span-3" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
      <Reveal>
        <h2 className="section-title">The collection</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-5 max-w-[52ch] font-light leading-relaxed text-mist">
          Framed spaces awaiting your own artifacts: cosplay, screenshots, artwork, and
          collectibles.
        </p>
      </Reveal>
      <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-6">
        {PLATES.map((plate, i) => (
          <motion.figure
            key={plate.caption}
            className={`plate ${plate.span}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className={`plate-frame ${plate.tone}`}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
            />
            <figcaption className="plate-caption">{plate.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
