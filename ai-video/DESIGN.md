# DESIGN.md — AI Video & Ad Creative Showreel Microsite

## 1. Surface Mode & Physical Scene
- **Surface Mode:** `Experience` + `Persuade` — a dark screening-room portfolio where playable video artifacts lead immediately on the first viewport and the UI chrome recedes behind the work.
- **Physical Scene:** Creative director's color-grading suite and mobile-first screening bay — calibrated deep obsidian surfaces so 9:16 vertical ad frames and studio-paper motion graphics pop with true tonal separation without glare or neon distraction.
- **Target Audiences:**
  - **Track A (Work.ua / Product Teams, `?lang=ua`):** Ukrainian hiring managers and performance leads evaluating AI video production fluency, speed, safe-zone discipline, and audio polish.
  - **Track B (White-Label Agencies, default `EN`):** US/EU creative directors evaluating modular hook-testing speed, visual consistency, and ready-to-run deliverable hygiene.
- **Primary Action:** Play the lead showreel immediately on Screen 1, filter by production format, and initiate a test-creative or role inquiry via `riazantsevivan123@gmail.com`.

## 2. Color System (Restrained Obsidian + Warm Ivory + Electric Signal)
No purple/violet hues, no neon background glows, no gradient text, and no cream-card defaults.

| Token | Value | Role | Contrast Check |
|---|---|---|---|
| `--bg` | `#090A0C` | Primary obsidian screening canvas | Base |
| `--surface` | `#111317` | Card body / structural container | 1.15x step |
| `--surface-raised` | `#181B21` | Interactive control surface / phone bezel | 1.35x step |
| `--border` | `#262A33` | Subtle 1px structural hairline | Crisp edge |
| `--border-strong` | `#3A404D` | Hover / active non-accent hairline | Clear state |
| `--ink` | `#F3EFE6` | Primary warm ivory typography | `17.4:1` on `--bg` |
| `--ink-muted` | `#A9A49A` | Secondary warm stone copy | `7.9:1` on `--bg` |
| `--ink-dim` | `#847F76` | Tertiary metadata / spec labels | `4.9:1` on `--surface` |
| `--accent` | `#C8F35B` | Subtle electric citron signal (primary CTA, active play state, focus ring, timeline progress) | `14.8:1` on `--bg` |
| `--accent-ink` | `#090A0C` | Ink placed on `--accent` surfaces | `14.8:1` on `--accent` |

## 3. Typography (Verified EN + UA Cyrillic Coverage)
- **Display & UI Sans:** `Manrope` (`400`, `500`, `600`, `700`, `800`) — loaded from Google Fonts with verified `cyrillic`, `cyrillic-ext`, `latin`, and `latin-ext` subsets (full Ukrainian `Є`, `І`, `Ї`, `Ґ` glyph parity).
  - `h1`: `clamp(2.25rem, 4vw, 3.65rem)`, weight `800`, line-height `1.04`, tracking `-0.035em`.
  - `h2`: `clamp(1.65rem, 2.5vw, 2.35rem)`, weight `700`, line-height `1.12`, tracking `-0.025em`.
  - `h3`: `1.125rem`, weight `700`, line-height `1.28`, tracking `-0.015em`.
  - Body: `1rem` (`16px`), weight `400`, line-height `1.6`, max measure `64ch`.
- **Technical Measurements Only:** `JetBrains Mono` (`400`, `500`) — strictly restricted to real numerical/technical readouts (timecodes `0:32`, resolutions `9:16`, loudness `-14.0 LUFS`, frame rates `30fps`) with `font-variant-numeric: tabular-nums`. Never used as decorative copy.

## 4. First Viewport & Layout Rhythm
- **Screen 1 (`1440×900`):** Single-row 64px top bar (`Ivan Riazantsev` + `← Main Portfolio`, section anchors, `EN / UA` switcher, contact CTA) over an asymmetric 2-column screening stage:
  - Left column: Direct `h1` (zero eyebrow/kicker above heading), 2-line factual summary, 3-item instant Screening Queue switcher (`30s Agency Spec Showreel`, `Pixar 3D Barrier Story`, `4 Free GitHub AI Tools`), primary + secondary CTAs, and one-line inline technical baseline.
  - Right column: Commandingly framed playable `9:16` phone viewport (`aspect-ratio: 9/16`, sized to fit completely above the fold at `900px` viewport height) with sharp poster, play/pause, seek bar, timecode, mute/unmute, and fullscreen controls.
- **Catalog (`#catalog`):** Category filter tabs (`All`, `DTC Performance Ads`, `Dynamic Motion Reels`, `Workflow Walkthrough`) orchestrating zero-orphan layouts across every filter state:
  - Featured full-width 2-column showcase card for the `30s Agency Spec Showreel` (`9:16` player + 3-hook beat breakdown).
  - Balanced 3-column desktop grid (`1` col mobile, `2` col tablet, `3` col desktop) for the 3 DTC Skincare Spec Ads and 3 Cinema-v3 Dynamic Motion Reels.
  - Full-width `16:9` widescreen cinema screening card for the `2-Minute AI Production Workflow Walkthrough`.
- **Pipeline & Collaboration (`#pipeline`):** Concise 4-stage sequential production chain (real workflow order) + 2-column honest engagement breakdown (Track A In-House/Remote Roles vs. Track B White-Label Agency Partner).
- **Footer (`#contact`):** Direct email (`riazantsevivan123@gmail.com`) with one-click copy, back-link (`../`), and explicit spec/original provenance note.

## 5. Motion, Controls & Accessibility Floor
- **Video Hygiene:** Every `<video>` carries a crisp extracted high-contrast `.jpg` poster (never black frame 0), `playsinline`, `preload="metadata"`, and `-movflags +faststart`. Playing one video automatically pauses all others.
- **Custom Controls:** Unified SVG icon set (`1.75px` stroke, zero emoji icons) providing Play/Pause, click/drag timeline scrub, Mute/Unmute, and native Fullscreen toggle.
- **Browser Surfaces:** Themed `::selection`, custom slim dark scrollbars, high-contrast `:focus-visible` rings (`2px solid #C8F35B`, `outline-offset: 3px`), explicit `[hidden] { display: none !important; }`, and `@media (prefers-reduced-motion: reduce)` compliance.
- **Bans Enforced:** Zero eyebrows/kickers above headings, zero gradient text, zero left-border accent bars, zero nested cards, zero fake client logos or ROAS figures, zero horizontal overflow (`0px` at `1440px` and `390px`).
