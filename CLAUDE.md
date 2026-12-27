# Mizaj project direction

- Keep `/` as an independent, commerce-focused homepage with products, collections, discovery, and brand storytelling.
- Keep the immersive campaign on `/experience`; do not put the cinematic hero back on the homepage or simply duplicate it.
- Keep the existing routes and shopping behavior working. Clearly label sample prices, conceptual imagery, and demo-only forms.
- Use the existing GSAP dependency and a shared animation utility for complex timelines and ScrollTrigger reveals. Prefer CSS transitions for simple hover/state changes; clean up contexts and triggers; respect reduced-motion preferences; do not delay shopping interactions.
- Retain native scrolling unless a specific requirement demonstrates that a smooth-scroll library is necessary. Do not add animation dependencies without a technical reason.
- Prefer local imagery in `public/img`. Do not reintroduce removed video assets; use a local video only if one is present and appropriate.
