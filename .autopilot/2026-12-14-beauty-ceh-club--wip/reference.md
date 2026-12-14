# Reference Synthesis (BEAUTY ЦЕХ CLUB)

## Visual Anchor
- **Base aesthetic (Photo 15 + Arden House + Lystré):** Warm alabaster magazine canvas (`#F7F4EF`) alternating with soft linen bands (`#EDE8E0`), deep editorial charcoal ink (`#161413`), delicate architectural hairlines (`rgba(22, 20, 19, 0.10)`), generous whitespace, 70% photography / 20% monumental display headlines / 10% micro-copy.
- **Accent & Drama (Photo 1 + Sofia Baburina + Maisoné):** Deep velvet burgundy (`#7D1935`) with warm champagne highlight (`#DFC7B2`) on dark Best Value card, diagonal gloss sheen (`sk-sheen`) on primary CTA buttons.
- **Typography:** `Cormorant Garamond` (light/regular/italic Cyrillic display) paired with `Manrope` (crisp UI & clean Cyrillic body).
- **Avoid (from Dribbble 26884123 counter-example):** Harsh pure `#000` backgrounds, neon pink stickers, noisy SaaS box shadows, and `—` em-dashes.

## Signature Motion Choreography
1. **Smooth Inertia Scroll:** Lenis configured globally, paused automatically when modals open, disabled gracefully for `prefers-reduced-motion: reduce`.
2. **2.5D Multi-Plane Cover (Hero + ZERON + Maisoné):** Monumental ghosted watermark (`BEAUTY ЦЕХ`) drifting laterally on scroll behind Anna's editorial portrait (`hero-editorial.jpg`) + an overlapping floating detail card (`look-bridal-2.jpg`) responding to both scroll depth and subtle desktop pointer parallax, anchored by a crisp lookbook ticker strip.
3. **Zero-Opacity Mask Reveals (Vasari):** Headlines and portrait frames emerge smoothly out of overflow/clip masks on scroll instead of generic fade-ups.
4. **Interactive Look Transformation Split (Saltline + Trylook):** Draggable/keyboard-accessible Before/After split on Anna's real transformation photo paired with clickable technique callout pills.
5. **Interactive Poster & Lesson Modals:** Hover-expanding December editorial cards and horizontal lesson preview shelf opening crisp agenda drawers/modals.
