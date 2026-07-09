import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  ["Characters", "#characters"],
  ["Planets", "#planets"],
  ["Lightsabers", "#lightsabers"],
  ["Timeline", "#timeline"],
  ["Gallery", "#gallery"],
  ["Community", "#community"],
] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-nav border-b border-white/8 bg-canvas/70 backdrop-blur-md"
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="font-display text-xl tracking-wide text-ivory">
          Galaxy <span className="italic text-gold">Fans</span>
        </a>
        <ul className="hidden items-center gap-8 text-[13px] font-light tracking-[0.14em] text-mist lg:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a className="nav-link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          data-open={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-white/8 bg-canvas/95 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="flex flex-col gap-5 px-5 py-6 text-sm tracking-[0.14em] text-mist">
              {LINKS.map(([label, href]) => (
                <li key={href}>
                  <a className="nav-link" href={href} onClick={() => setOpen(false)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
