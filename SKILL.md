---
name: g2code-design
description: Use this skill to generate well-branded interfaces and assets for G2Code (G2 Code), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Quick orientation:
- `styles.css` is the single entry point — link it (it `@import`s every token + font file under `tokens/`).
- Tokens live in `tokens/` (colors, typography, spacing, effects, fonts, base). Use the CSS custom properties — e.g. `--grad-brand`, `--violet-500`, `--surface-card`, `--text-strong`, `--font-display`.
- Components live in `components/core/` (`Button`, `Badge`, `Card`, `Input`, `Accordion`), each with a `.prompt.md` usage note. In HTML, load `_ds_bundle.js` and read them from `window.G2CodeDesignSystem_8e4259`.
- A full landing-page reference is in `ui_kits/landing/index.html`.
- Logo: `assets/g2code-logo.png` (use on near-black backgrounds only).

Brand in one line: dark-first, minimalist, premium B2B tech. One violet→magenta accent (`#4D0BE0 → #BE13EC`) on near-black, Space Grotesk / Sora / JetBrains Mono, outline (Lucide-style) icons, soft rounded corners, violet glow on accents, gentle scroll-reveal motion. Tone: consultative, results-driven, Portuguese (BR). No emoji, no cyberpunk/robot/brain clichés.
