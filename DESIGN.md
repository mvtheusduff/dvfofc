---
name: DVF Tech
description: Premium, minimalist tech-agency site built around one job — turn a visitor into a WhatsApp budget request.
colors:
  ink: "#0A0E17"
  surface: "#F7F9FC"
  white: "#FFFFFF"
  brand: "#2563EB"
  brand-600: "#1D4FC7"
  brand-300: "#93AEFD"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.18em"
rounded:
  md: "16px"
  lg: "24px"
  pill: "999px"
spacing:
  section: "96px-128px"
  card-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.brand-600}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.lg}"
---

# Design System: DVF Tech

## 1. Overview

**Creative North Star: "The Quiet Sales Engineer"**

DVF Tech sells websites, systems and automations to business owners who don't have time to evaluate technical claims. The site's entire job is to feel like proof of competence: if the site itself is fast, clean, and considered, the agency that built it must be too. Every section exists to move the visitor one step closer to WhatsApp, never to decorate.

The system is restrained on purpose. One accent color (a confident, saturated blue) carries every call to action and every moment of emphasis; everything else lives in white, near-black ink, and a single light-gray surface tone. Glassmorphism, soft shadows, and a light mesh gradient give the interface a technological, slightly futuristic finish without ever tipping into noise. It explicitly rejects the generic freelancer-agency look (purple/pink gradients, stock icons, identical cards with no hierarchy) and fabricated social proof — no invented client logos, testimonials, or project counts.

**Key Characteristics:**
- One accent blue, used with intention: buttons, links, icon tiles, the scroll progress bar, chart-like data.
- Soft glassmorphism (translucent white/near-black panels with blur) marks elevated UI: the navbar once scrolled, the stats bar, the mobile menu.
- Cards carry a real, soft ambient shadow by default — a deliberate departure from stricter "flat except CTA" systems, because "cards modernos" (modern, tactile cards) was an explicit brief requirement here.
- Motion is progressive enhancement: Lenis smooth scroll, GSAP ScrollTrigger reveals, the custom cursor, and the animated counters all degrade gracefully to a fully visible, fully functional page if the CDN scripts fail or `prefers-reduced-motion` is set.

## 2. Colors

A near-monochrome canvas (white, ink, light gray) with exactly one saturated color running through it.

### Primary
- **Brand Blue** (`#2563EB`): The system's only saturated color. Every primary button, active nav underline, icon-tile fill, price/emphasis text, and the scroll progress bar.
- **Brand Blue Deep** (`#1D4FC7`): Hover/pressed state of Brand Blue.
- **Brand Blue Light** (`#93AEFD`): Brand Blue's light tint for use on dark surfaces (the CTA band, dark-mode logo wordmark, "tudo isso" emphasis).

### Neutral
- **Ink** (`#0A0E17`): Primary text on light backgrounds; the page background in dark mode; the fill for the dark "Nós resolvemos tudo isso" and closing-CTA bands.
- **Surface** (`#F7F9FC`): The alternate section background (Serviços, Resultados) — one step off white, never competing with card backgrounds.
- **White** (`#FFFFFF`): Page background and card surfaces.

### Named Rules
**The One Accent Rule.** Brand Blue is the only saturated hue in the system. If a second saturated color shows up anywhere, that's drift, not a design decision.

## 3. Typography

**Display Font:** Bricolage Grotesque (with system sans-serif fallback)
**Body Font:** Hanken Grotesk (with system sans-serif fallback)

**Character:** Both faces are modern grotesques, deliberately chosen over the Inter/Space Grotesk/Sora default that most AI-generated tech sites converge on. Bricolage Grotesque's slight optical-size personality gives headlines real character at large sizes; Hanken Grotesk stays clean and neutral for body copy so it never competes with the display face.

### Hierarchy
- **Display**: Hero headline and every section `<h2>`, bold weight, tight line-height, `text-wrap: balance` so headlines never end on an orphaned word.
- **Title**: Card and timeline-step headings (`<h3>`), medium-bold weight.
- **Body**: Paragraph copy, regular weight, relaxed line-height.
- **Label**: The single hero kicker only — uppercase, wide letter-spacing, Brand Blue. Not repeated above other sections.

### Named Rules
**The One Emphasis Word Rule.** The hero headline and the closing CTA line each carry exactly one Brand-Blue-colored word or phrase (`vender`, `tudo isso`) — never the whole line.

## 4. Elevation

Layered, not flat. Cards carry a real, soft ambient shadow (`shadow-card` / `shadow-card-dark` in dark mode) by default — this system trades the stricter "flat with hairline borders" doctrine for a tactile, glassy premium feel, because "cards modernos" was an explicit brief requirement. Primary buttons additionally carry `shadow-glow`, a blue-tinted glow that makes the conversion action visually heavier than any card around it.

### Shadow Vocabulary
- **shadow-card** (`0 8px 30px -12px rgba(10,14,23,0.12)`): Default resting shadow for every card and glass panel.
- **shadow-card-dark** (`0 8px 30px -12px rgba(0,0,0,0.6)`): Dark-mode equivalent.
- **shadow-glow** (`0 20px 60px -20px rgba(37,99,235,0.45)`): Reserved for primary CTA buttons — the visual signal for "the one clickable thing that matters here."

### Named Rules
**The Glow Is Earned Rule.** Only primary conversion buttons get the blue glow. Cards get the quiet ambient shadow; they never compete with a CTA for visual weight.

## 5. Components

### Buttons
- **Shape:** Full pill (`border-radius: 999px`).
- **Primary:** Brand Blue fill, white text, `shadow-glow`. Hover deepens to Brand Blue Deep and lifts 2px.
- **Secondary:** Transparent fill, 15% ink/white border. Hover darkens the border and tints the background faintly.

### Cards
- **Corner style:** Large radius (24px) — soft, tactile, never sharp.
- **Background:** White on Surface, or Surface-tinted glass on White, always one step apart from the section background.
- **Shadow:** `shadow-card` at rest; service/portfolio cards additionally lift 6px and gain `shadow-glow` on hover.

### Glass Panels
- **Style:** 70% white (dark mode: 4% white) with `backdrop-blur-xl` and a soft border. Used for the scrolled navbar, the stats bar, and the mobile nav dropdown — always for UI that floats above content, never for static page sections.

### Custom Cursor
- A 7px filled dot plus a 34px ring, both fixed-position and driven by `transform`, never `width`/`height`, to stay off the layout thread. Expands to 56px and hollows out over anything carrying `data-cursor-hover`. Fine-pointer devices only; never removes the OS cursor unless it activates successfully.

### Hero Device Mockup (signature component)
A laptop + phone mock-up built entirely from HTML/CSS blocks and gradients (no stock imagery, no fabricated screenshots), floating gently via a slow CSS `float` keyframe and a subtle GSAP scroll-parallax.

## 6. Do's and Don'ts

### Do:
- **Do** keep Brand Blue to marked moments: buttons, one headline word, icon tiles, price/emphasis text.
- **Do** let cards carry `shadow-card` by default; reserve `shadow-glow` for primary CTAs only.
- **Do** keep every animation (Lenis, GSAP reveals, counters, custom cursor) a progressive enhancement — the page must stay fully visible and usable with JS or the CDN scripts unavailable.
- **Do** label illustrative portfolio/example content clearly as such; never present it as a real client or case study.

### Don't:
- **Don't** introduce a second saturated color anywhere in the system.
- **Don't** fabricate social proof: no invented client logos, testimonials, or project/client counts presented as historical fact.
- **Don't** repeat the hero's uppercase kicker above other sections.
- **Don't** animate `width`/`height`/`padding`/`margin` for decorative motion (the custom cursor and scroll-progress bar use `transform: scale`/`scaleX` specifically to avoid this).
- **Don't** read as a generic freelancer-agency template: no purple/pink gradients, no stock icon packs, no identical unstructured card grids.
