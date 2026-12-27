import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function createMotionContext(scope: Element | null, setup: () => void) {
  if (!scope || typeof window === "undefined" || prefersReducedMotion()) return null;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap.context(setup, scope);
}

export function revealOnScroll(elements: Element[], stagger = 0) {
  if (!elements.length) return;
  gsap.fromTo(elements, { autoAlpha: 0.84, y: 16 }, {
    autoAlpha: 1,
    y: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger,
    scrollTrigger: { trigger: elements[0], start: "top 92%", once: true }
  });
}

export function revealImagesOnScroll(elements: Element[], stagger = 0) {
  if (!elements.length) return;
  gsap.fromTo(elements, { clipPath: "inset(3% 2% 3% 2%)" }, {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 0.9,
    ease: "power2.out",
    stagger,
    scrollTrigger: { trigger: elements[0], start: "top 92%", once: true }
  });
}

export { gsap, ScrollTrigger };
