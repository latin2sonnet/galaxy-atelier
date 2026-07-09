import { motion } from "motion/react";
import Reveal from "./Reveal";

export default function Community() {
  return (
    <section id="community" className="relative border-t border-white/8 bg-canvas-2">
      <div className="mx-auto max-w-[760px] px-5 py-32 text-center md:py-44">
        <Reveal>
          <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.05] text-ivory">
            The conversation <span className="italic text-gold">continues.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-8 max-w-[46ch] font-light leading-relaxed text-mist">
            Discussion boards, cosplay submissions, lore essays, episode rankings, and a newsletter
            for fan events. It all begins here.
          </p>
        </Reveal>
        <Reveal delay={0.22}>
          <div className="mt-12">
            <motion.a
              href="mailto:hello@galaxyfans.example"
              className="btn-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              Join the Community
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
