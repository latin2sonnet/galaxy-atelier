/**
 * Fixed-canvas starfield. Stars twinkle gently and drift with scroll for
 * parallax depth. Renders a single static frame when the visitor prefers
 * reduced motion.
 */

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

export function initStarfield(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let stars: Star[] = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let scrollY = 0;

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
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = seed(Math.round(width * height * STAR_DENSITY));
    if (reduceMotion.matches) draw(0);
  };

  const draw = (time: number) => {
    ctx.clearRect(0, 0, width, height);
    const t = time / 1000;
    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      // Parallax: deeper stars drift less as the page scrolls.
      const y = (((star.y * height - scrollY * star.depth * 0.12) % height) + height) % height;
      const twinkle = reduceMotion.matches
        ? 1
        : 0.75 + 0.25 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
      const gold = i / stars.length < GOLD_RATIO;
      ctx.beginPath();
      ctx.arc(star.x * width, y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = gold
        ? `rgba(201, 169, 106, ${star.baseAlpha * twinkle})`
        : `rgba(236, 233, 226, ${star.baseAlpha * twinkle * 0.8})`;
      ctx.fill();
    }
  };

  const loop = (time: number) => {
    scrollY = window.scrollY;
    draw(time);
    rafId = requestAnimationFrame(loop);
  };

  const onMotionChange = () => {
    cancelAnimationFrame(rafId);
    if (reduceMotion.matches) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(loop);
    }
  };

  window.addEventListener("resize", resize);
  reduceMotion.addEventListener("change", onMotionChange);
  resize();
  onMotionChange();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    reduceMotion.removeEventListener("change", onMotionChange);
  };
}
