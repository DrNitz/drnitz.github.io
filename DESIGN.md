# Design direction: drnitz.com main page

Reading this as: a GP's portfolio and clinical-education index for patients, clinicians and builders, in a plain clinical-editorial language, dial ENERGY 1 / RHYTHM 2 / MOTION 2.

## Dials

- **ENERGY 1.** A doctor's site should speak quietly and get out of the way. No loud entrance, no oversized marketing voice.
- **RHYTHM 2.** The sections follow real content, not one repeated template: hero, project list, topic index with a subhead, two-column about, short contact. There are a few deliberate breaks, not uniform cards everywhere.
- **MOTION 2.** One motion gesture only: the pointer parallax on the clinical skeleton. It stops under `prefers-reduced-motion: reduce`. Everything else is static or a short hover transition.

## Palette and contrast

Core: `#0b0c10` ground, `#EAF0F3` primary text, `#9FB0BC` secondary text. Accent: `#66FCF1`, with `#45A29E` as its deeper sibling for quiet labels.

Reason for dark: the clinical skeleton background is drawn in those teal strokes and tuned for a dark ground. It is an identity motif, not a "tech looks dark" default. Dark-only is locked. A light theme would need the figure re-tuned for light and both modes verified under R-34, so it is deliberately out of scope.

Verified text ratios on `#0b0c10`: `#EAF0F3` 16.99:1, `#9FB0BC` 8.76:1, `#66FCF1` 15.60:1, `#45A29E` 6.44:1, `#06171a` on `#66FCF1` 14.63:1. All clear WCAG AA.

Non-text contrast is 3:1 or better: `--border` raised from white 0.12 (1.35:1) to white 0.35 (3.16:1), the primary nav border from accent 0.28 (2.15:1) to 0.55 (5.18:1), and the draft-status underline from deep 0.55 (2.70:1) to 0.65 (about 3.4:1). The focus ring is solid accent at 15.60:1.

## Typography

Atkinson Hyperlegible for body text. It was designed for low-vision readability, which is the right job for patient-facing clinical writing. Crimson Pro for display headings. It is a calm book serif, closer to a written note than a startup landing page. Both fonts were chosen for the content, not because they are defaults.

## Spacing and layout

Content width 1120px, wrapped with `min(1120px, 100% - 48px)` and 32px gutters on small screens. Sections use 58px vertical padding on desktop and 40px on mobile, with an intermediate step at 768px. Whitespace separates sections and gives the rhythm; it is not leftover space. One focal point per screen: the visible `h1` in the hero, then the current section heading.

The page opens with the work, then the Anraksha topic index, then the author, then contact. That follows how a visitor actually reads the site: what is here, what is ready, who wrote it, how to reach me.

## The skeleton motif (`#anatomy-figure`)

Kept as requested. It is the one recognisable visual gesture, a clinical figure behind the text at low opacity with a pointer parallax. Intrinsic dimensions `1024 x 1024` are declared on the image to reserve space and stop layout shift (R-40). The parallax stays behind the `reduceMotion` gate and moves only while the pointer moves, so it needs no pause control.

## Copy and the R-37 override

Voice is first person, short sentences, clinical precision, no buzzwords. Plain CTAs name the action.

The self-quote on `index.html` line 311 is the owner's own writing and stays verbatim, em dash and all. Under R-37's conflict protocol: the character is the em dash (U+2014), the rule is R-02, the owner was asked, and the owner chose to keep it. That is a recorded override, not an oversight. The same quote in `README.md` also stays verbatim. Every other em dash in agent copy is removed.
