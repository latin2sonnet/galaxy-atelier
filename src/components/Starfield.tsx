import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  depth: number;
}

const STAR_DENSITY = 1 / 14000; // stars per px^2
const GOLD_RATIO = 0.12; // fraction of stars tinted gold

/** Fixed-canvas starfield: gentle twinkle plus scroll parallax for depth. */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let rafId = 0;

    const seed = (count: number): Star[] =>
      Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random(),
        radius: 0.4 + Math.random() * 1.1,
        baseAlpha: 0.15 + Math.random() * 0.5,
        twinkleSpeed: 0.3 + Math.random() * 0.9,
        twinklePhase: Math.random() * Math.PI * 2,
        depth: 0.15 + Math.random() * 0.85,
      }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = seed(Math.round(width * height * STAR_DENSITY));
    };

    const loop = (time: number) => {
      const t = time / 1000;
      const scrollY = window.scrollY;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        // Parallax: deeper stars drift less as the page scrolls.
        const y = (((star.y * height - scrollY * star.depth * 0.12) % height) + height) % height;
        const twinkle = 0.75 + 0.25 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
        const gold = i / stars.length < GOLD_RATIO;
        ctx.beginPath();
        ctx.arc(star.x * width, y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = gold
          ? `rgba(201, 169, 106, ${star.baseAlpha * twinkle})`
          : `rgba(236, 233, 226, ${star.baseAlpha * twinkle * 0.8})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize);
    resize();
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full"
    />
  );
}
