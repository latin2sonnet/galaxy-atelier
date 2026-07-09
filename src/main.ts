import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource-variable/outfit/index.css";
import "./style.css";

import { initStarfield } from "./starfield";
import { initMotion } from "./motion";

const starfield = document.querySelector<HTMLCanvasElement>("#starfield");
if (starfield) initStarfield(starfield);

initMotion();

// Mobile menu
const toggle = document.querySelector<HTMLButtonElement>("#menu-toggle");
const menu = document.querySelector<HTMLElement>("#mobile-menu");

if (toggle && menu) {
  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("hidden", !open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  });
}
