# OffPilot hero refinement

Updated 2 December 2026 in the local `offpilot-next` application.

## Result

- Kept the headline and hand-drawn social illustrations, with more deliberate spacing and responsive placement.
- Paired Manrope with the existing Instrument Serif font and a short animated red underline.
- Added a concise explanation of feed blocking and retained messaging.
- Added working actions: **Explore OffPilot** opens `/product`; **See how it works** scrolls to `#difference`.
- Consolidated platform availability into one coming-soon row.
- Added visible keyboard focus, touch targets of at least 44px, both color themes, and a static reduced-motion presentation.
- Added no dependencies or client JavaScript.

Source changes: `src/components/HeroSection.tsx` and `src/styles/hero.css`.

## Verification

`npx tsc --noEmit` and `npm run build` both passed.

Sixteen browser scenarios passed against the production build:

- Light and dark themes at 320×740, 375×812, 390×844, 768×1024, 1280×720, 1440×900, and 1920×1080.
- Header clearance, headline containment, zero horizontal overflow, touch-target sizes, and no JavaScript errors at every size.
- Working product navigation, product-preview scrolling, visible focus, and keyboard order at 390px and 1440px in both themes.
- Reduced-motion checks at 390px and 1440px: no running hero animations. Content visibility also checked with CPU throttled 4×.

Raw measurements: [checks.json](checks.json).

Visual review: [before desktop](before-desktop.png), [before mobile](before-mobile.png), [final desktop](final-1440-light.png), [final laptop](final-1280-light.png), [final mobile](final-390-light.png), [final dark desktop](final-1440-dark.png), [final dark mobile](final-390-dark.png). Reviewed mobile and laptop compositions for readability and separation between text and illustrations.

## Broader motion audit

The Frontend Atlas full-page motion audit ran at 1440px and 390px with normal and reduced motion. All four runs had zero browser errors and zero horizontal overflow. No hero content was flagged as stuck invisible.

The full-page audit did **not** pass all thresholds. Normal-motion scrolling measured a 33.3ms 95th-percentile frame time. Desktop cumulative layout shift was 0.155, with the largest recorded shifts in `.removes-inner` and `.sl-extension-detail`; mobile was 0.059. The audit also flagged hidden alternate-theme screenshots, the reduced-motion video layer, and a mobile research link. These sections were outside the hero edit. Hero/font-related individual load shifts were approximately 0.007–0.013.

These are local headless measurements, not field performance data. Full details and screenshots are in [motion-audit/report.json](motion-audit/report.json).
