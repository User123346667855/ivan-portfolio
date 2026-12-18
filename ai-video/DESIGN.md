# DESIGN.md — Short-Form Tech Motion Screening Room

## 1. Intent

A trilingual EN/UA/RU microsite for Ivan Riazantsev's short-form tech, SaaS, and creator motion reels. The page should read like a quiet screening room: the work leads, the interface stays out of the way, and every claim is grounded in original editorial production.

**Audience:** developers, product teams, SaaS founders, creator-tool teams, and creative leads who need crisp motion explanation rather than advertising pastiche.

**Primary action:** play a reel, then start a conversation at `riazantsevivan123@gmail.com`.

**Publication set:** three original Cinema-v5 editorial reels:
1. `reel01-github-ai-tools` — 4 Free GitHub AI Tools.
2. `reel02-local-creator-stack` — 4 Local Open-Source Creator Tools.
3. `reel03-backend-api-tools` — 4 Open-Source Backend & API Tools.

The structure is deliberately ready for additional Cinema-v5 reels without redesigning the page.

## 2. Approaches Considered

- **Editorial screening room — selected.** A strong typographic introduction, one large hero player, three-work selector, and a balanced three-card grid. It gives three works enough visual weight and scales cleanly to six.
- **Video wall.** More thumbnails above the fold, but it makes the current set feel sparse and turns the page into a feed.
- **Case-study tunnel.** Useful for long breakdowns, but it hides the actual reels behind navigation and overstates the available material.

## 3. Visual System

| Token | Value | Role |
|---|---|---|
| `--bg` | `#090A0C` | Screening-room canvas |
| `--surface` | `#101216` | Reel cards and structural panels |
| `--surface-raised` | `#181C21` | Controls and hover surfaces |
| `--border` | `#272B33` | Hairline structure |
| `--border-strong` | `#414855` | Active and interactive edges |
| `--ink` | `#F4F2EC` | Primary typography |
| `--ink-muted` | `#B1B0AA` | Body and secondary typography |
| `--ink-dim` | `#94938D` | Technical metadata |
| `--accent` | `#C8F35B` | Active selection, focus, play state |
| `--accent-ink` | `#090A0C` | Text on accent surfaces |

No gradient text, decorative glow, fake client logos, invented metrics, or stock imagery. Sharp 10–16 px corner radii keep the interface editorial rather than toy-like.

## 4. Typography

- **Manrope** for display and UI: weights 400, 500, 600, 700, 800; Cyrillic-safe Google Fonts request including Ukrainian glyphs.
- **JetBrains Mono** for actual measurements only: episode numbers, aspect ratio, duration, frame rate, and loudness.
- Fluid type uses `clamp()` with `rem` bounds. Paragraphs stay near 60–68 characters; headings use balanced wrapping.

## 5. First Viewport

At 1440×900, a compact header sits above an asymmetric two-column composition:

- **Left:** direct `h1` — “Short-Form Tech, SaaS & Creator Motion Reels” — followed by a concise positioning paragraph, four capability cues, two CTAs, and the three-reel screening selector.
- **Right:** one 9:16 custom player in a restrained device frame, with the active title, episode number, and measured technical metadata below it.

The hero player begins with `reel01-github-ai-tools`. Selecting another reel changes its source and poster without adding or removing DOM.

## 6. Showcase Grid

`#work` contains exactly three equal-weight reel cards. Each card has:

- A real 1080×1920 MP4 with its matching extracted poster.
- A custom HTML5 control bar: play/pause, seek, timecode, mute, fullscreen.
- Episode number, EN/UA/RU title, concise craft description, and technical metadata.
- `loading="lazy"`, explicit `width`/`height`, and `preload="metadata"` for offscreen players.

The CSS grid uses three explicit desktop columns, two tablet columns, and one mobile column. Future Cinema-v5 cards can be appended in source order; the player and translation setup are data-driven.

## 7. Craft Story

A four-step strip explains the actual production language:

1. **Editorial systems** — sharp utility-led scripts and shot logic.
2. **Code-driven motion** — HyperFrames + deterministic GSAP choreography, tactile screen-native product UI, and terminal demos built for clarity.
3. **Caption sync** — Whisper-timed kinetic text with deliberate safe zones.
4. **Voice-first mix** — natural studio voiceover led, SFX supported, broadcast mastering at -14.1 LUFS.

## 8. Interaction & Accessibility

- EN/UA/RU switcher supports `?lang=ua` and `?lang=ru`, updates `document.documentElement.lang`, title, description, copy, ARIA labels, and URL state.
- Hero selection uses native buttons with `aria-pressed`, not a falsely implemented tab pattern.
- Custom controls are native buttons and a labeled range input with visible focus states.
- Playing one video pauses every other video.
- Poster and source paths are relative; all links and media remain local except the font request.
- Skip link, semantic landmarks, one `h1`, ordered headings, reduced-motion handling, and high-contrast focus rings are mandatory.
- Copy Email uses the Clipboard API with a manual-selection fallback and a polite live status.

## 9. Honest Provenance

These are original editorial productions. Product interfaces shown inside the reels are illustrative demo UI, not claims of client work or endorsements. No fabricated customers, paid campaigns, performance figures, or third-party logos are presented as portfolio evidence.

## 10. Verification

- `node --check app.js`
- Case-insensitive forbidden-reference scan across the complete project.
- Media decode and poster-dimension checks.
- `design-gate` exit 0 with desktop/mobile visual inspection.
- Check EN, UA, and RU layouts, language state, all three hero sources, playback controls, copy feedback, and absence of broken media.
