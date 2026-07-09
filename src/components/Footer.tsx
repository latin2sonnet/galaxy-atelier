export default function Footer() {
  return (
    <footer className="border-t border-white/8">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center md:px-10">
        <p className="font-display text-lg text-ivory">
          Galaxy <span className="italic text-gold">Fans</span>
        </p>
        <p className="max-w-[52ch] text-[13px] font-light leading-relaxed text-mist">
          An unofficial tribute made for entertainment. Not affiliated with Lucasfilm, Disney, or
          the official Star Wars brand.
        </p>
      </div>
    </footer>
  );
}
