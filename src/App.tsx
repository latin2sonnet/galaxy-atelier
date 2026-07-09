import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Starfield from "./components/Starfield";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import IconsGallery from "./components/IconsGallery";
import Planets from "./components/Planets";
import Sabers from "./components/Sabers";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import Community from "./components/Community";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // Lenis drives smooth scrolling through GSAP's ticker so ScrollTrigger and
  // the scrollbar stay in perfect sync.
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Anchor navigation routes through Lenis so it glides instead of jumping.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const target = document.querySelector<HTMLElement>(anchor.hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -64 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Starfield />
      <div aria-hidden="true" className="grain fixed inset-0 z-grain pointer-events-none" />
      <Nav />
      <main id="top">
        <Hero />
        <IconsGallery />
        <Planets />
        <Sabers />
        <Timeline />
        <Gallery />
        <Community />
      </main>
      <Footer />
    </>
  );
}
