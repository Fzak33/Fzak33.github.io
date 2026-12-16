---
name: pacman-portfolio
version: 1.0
based_on: "Pacman design system — nexu-io/open-design (Apache-2.0), extended for a mobile-first portfolio"
colors:
  bg: "#000000"          # arcade cabinet black, page background
  surface: "#0B0B14"     # cards and panels
  maze: "#2A3FE5"        # primary — maze-wall blue, borders + CTAs
  pac: "#FFCC00"         # accent — Pac-Man yellow, highlights, score, active state
  pinky: "#F4B9B0"       # secondary — soft pink, tags and chips
  text: "#FFF7D6"        # body text on dark (replaces original #111827, unreadable on black)
  muted: "#A8A29E"       # secondary text, captions
  success: "#16A34A"
  warning: "#D97706"
  danger: "#DC2626"
fonts:
  display: "'Press Start 2P', system-ui, sans-serif"   # headings, HUD, buttons only
  body: "'Space Mono', ui-monospace, monospace"         # paragraphs, lists
spacing: { xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, xxl: 48px }   # 8pt grid
radius: { none: 0px, sm: 4px }
breakpoints: { mobile: "0-599px (design here first)", tablet: "600px", desktop: "1024px" }
---

# DESIGN.md — Pacman Arcade Portfolio (mobile-first)

## 1. Visual Theme & Atmosphere

A retro arcade cabinet: pure black screen, blue maze-wall borders, yellow Pac-Man highlights, pixel fonts and rows of dots. The portfolio reads like a game: the owner is **PLAYER 1**, projects are **LEVELS**, skills are **POWER-UPS**, experience is the **HIGH SCORE** table, and contact is **INSERT COIN**.

- Visual style: high-contrast, playful, dotted borders, 8-bit
- Design intent: instantly recognisable as arcade, but every word stays easy to read on a phone.

## 2. Color

| Token | Hex | Use |
|---|---|---|
| bg | `#000000` | page background |
| surface | `#0B0B14` | cards, panels, bottom nav |
| maze | `#2A3FE5` | borders, primary buttons, focus rings |
| pac | `#FFCC00` | active nav item, headings accents, scores, hover |
| pinky | `#F4B9B0` | tech-stack chips, tags |
| text | `#FFF7D6` | all body text |
| muted | `#A8A29E` | captions, dates |
| success / warning / danger | `#16A34A` / `#D97706` / `#DC2626` | status only |

- Text always sits on `bg` or `surface` — never dark text on black.
- Yellow is the signal colour: use it for one thing per screen (active state or key number), not everywhere.
- No gradients except a subtle CRT scanline overlay (see Motion).

## 3. Typography

- **Display — Press Start 2P**: headings, section titles, nav labels, buttons, stats. Never for paragraphs.
- **Body — Space Mono**: everything a visitor actually reads.
- Mobile scale: h1 20px · h2 16px · h3 12px · body 15px / line-height 1.6 · caption 12px.
- Desktop scale (≥1024px): h1 32px · h2 22px · h3 14px · body 16px.
- Use `clamp()` between the two scales. Press Start 2P is wide: keep headings ≤ 22 characters per line on mobile, letter-spacing 0.
- Load fonts from Google Fonts with `display=swap`.

## 4. Spacing & Grid

- 8pt grid. Page side padding 16px on mobile, 24px tablet, 48px desktop.
- Single column on mobile; 2 columns for project cards at ≥600px; 3 at ≥1024px.
- Max content width 1100px, centred.

## 5. Layout & Composition (page order)

1. **Start screen (hero)** — owner photo in a square frame with a 4px maze-blue border and pixelated corners; name in Press Start 2P; role; a blinking "PRESS START ▶" button that scrolls to Levels. Small HUD row on top: `1UP  [NAME]   HIGH SCORE  [years of experience]`.
2. **Player stats (about)** — 2–3 short sentences + stat bars (e.g. "FLUTTER ████████░░").
3. **Levels (projects)** — one card per project: screenshot, "LEVEL 01", name, one-line description, tech chips, buttons "PLAY" (live/store link) and "SOURCE" (GitHub). Phone screenshots shown in a device-shaped frame, not stretched.
4. **Power-ups (skills)** — grid of chips grouped by category, each with a small pixel icon (dot, cherry, ghost, power pellet).
5. **High scores (experience + education)** — table-style list: date · role · company.
6. **Insert coin (contact)** — email, GitHub, LinkedIn, CV download button.
7. Footer: `GAME OVER? — CONTINUE ▶` back-to-top + © year.

Separate sections with a row of yellow dots (`· · · · ·`), not lines.

## 6. Components

- **Buttons**: Press Start 2P 11–12px, uppercase, `maze` background, `text` colour, 0–4px radius, 2px yellow outline on hover/focus, min height 48px, min width 48px.
- **Cards**: `surface` background, 2px `maze` border (double-line or dotted for the maze look), 4px radius, 16px padding. Active/hover: border turns `pac`.
- **Chips**: Space Mono 12px, `pinky` 1px border, `pinky` text, 4px radius.
- **Bottom nav (mobile only, <600px)**: fixed, `surface` background, 64px tall + safe-area inset, 4–5 icons with tiny labels (START, LEVELS, SKILLS, SCORE, COIN). Active item in `pac` with a Pac-Man icon. On ≥600px it becomes a top bar.
- **Images**: lazy-load, `loading="lazy"`, `width`/`height` set, WebP. Pixel icons use `image-rendering: pixelated`; photos and screenshots do not.

## 7. Motion & Interaction

- Transitions 150–250ms, `steps()` easing for game feel on small things (blink, chomp), normal ease for layout.
- "PRESS START" blinks at 1s intervals; a tiny Pac-Man eats the dot divider when a section scrolls into view (once).
- Optional CRT scanline overlay at ≤6% opacity, off on mobile if it hurts readability.
- Respect `prefers-reduced-motion`: turn all of the above off.
- No sound by default.

## 8. Mobile rules (must follow)

- Design at 375px wide first, then scale up.
- Vertical scrolling only — no horizontal scroll, no canvas-only game navigation.
- Tap targets ≥ 48×48px with ≥ 8px between them.
- Body text never below 15px; pixel font never used for text longer than one line.
- Account for notch and home bar: `env(safe-area-inset-*)`.
- Lighthouse mobile target: Performance ≥ 90, Accessibility ≥ 95.

## 9. Voice & Brand

- Game words for section titles and buttons only (LEVELS, POWER-UPS, INSERT COIN). Descriptions use plain professional English so recruiters understand them instantly.
- Short, confident, specific — numbers over adjectives.

## 10. Anti-patterns

- Dark text on black; yellow body text; pixel font for paragraphs.
- Off-palette colours, gradients, glassmorphism, rounded "bubbly" corners.
- Game gimmicks that hide content (must "play" to see projects, autoplay sound, splash screens).
- Stretching phone screenshots to card width.
- Using real Pac-Man or ghost sprites from the game — draw original pixel shapes (dots, a yellow circle with a wedge, a simple ghost silhouette) instead.
