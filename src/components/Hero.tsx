import { motion, type Variants } from "motion/react";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const lineReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
};

function Orbit() {
  return (
    <svg viewBox="0 0 480 480" className="h-full w-full" fill="none" strokeLinecap="round">
      <circle cx="240" cy="240" r="70" stroke="#c9a96a" strokeOpacity="0.85" strokeWidth="1" />
      <circle cx="240" cy="240" r="150" stroke="#c9a96a" strokeOpacity="0.35" strokeWidth="0.75" />
      <circle cx="240" cy="240" r="215" stroke="#c9a96a" strokeOpacity="0.18" strokeWidth="0.75" />
      <g className="orbit-spin" style={{ transformOrigin: "240px 240px" }}>
        <circle cx="240" cy="25" r="4" fill="#c9a96a" />
      </g>
      <g className="orbit-spin-slow" style={{ transformOrigin: "240px 240px" }}>
        <circle cx="390" cy="240" r="2.5" fill="#e3c992" fillOpacity="0.8" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[100dvh] items-center overflow-hidden">
      {/* Mobile and tablet: the orbit drifts behind the headline, cropped at
          the right edge for the same asymmetry the desktop split gives. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-6 h-[340px] w-[340px] opacity-45 sm:-right-24 sm:h-[400px] sm:w-[400px] lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Orbit />
      </motion.div>
      <motion.div
        className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-14 px-5 pt-24 pb-16 md:px-10 lg:grid-cols-[7fr_5fr] lg:gap-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <div>
          <motion.p className="eyebrow mb-7" variants={rise}>
            A fan atelier
          </motion.p>
          <h1 className="font-display font-medium leading-[1.02] text-ivory">
            <span className="block overflow-hidden">
              <motion.span className="block text-[clamp(3.2rem,8.5vw,7.5rem)]" variants={lineReveal}>
                A galaxy,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block text-[clamp(3.2rem,8.5vw,7.5rem)] italic leading-[1.1] text-gold"
                variants={lineReveal}
              >
                curated.
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="mt-8 max-w-[42ch] text-base font-light leading-relaxed text-mist"
            variants={rise}
          >
            A tribute space for Star Wars devotees: the characters, the worlds, and the eternal
            argument between light and dark.
          </motion.p>
          <motion.div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" variants={rise}>
            <motion.a
              href="#characters"
              className="btn-primary w-full sm:w-auto"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              Explore the Collection
            </motion.a>
            <motion.a
              href="#community"
              className="btn-ghost w-full sm:w-auto"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              Join the Community
            </motion.a>
          </motion.div>
        </div>
        <motion.div className="relative hidden justify-center lg:flex" aria-hidden="true" variants={rise}>
          <div className="w-full max-w-[440px]">
            <Orbit />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
