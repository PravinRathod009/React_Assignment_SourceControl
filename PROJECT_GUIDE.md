# SourceControl Website — Project Guide

React 18 + Vite + React Router + **Tailwind CSS** (plain CSS only where Tailwind is awkward).
No animation library: motion is CSS + one small canvas engine, so the site stays light.

| | |
|---|---|
| Pages | `/` Home, `/contact` Contact, anything else → 404 |
| Home JS (gzip) | ~85 KB incl. React (React is its own long-cached chunk) |
| Contact JS (gzip) | ~7 KB, downloaded only when `/contact` is opened (lazy route) |
| CSS (gzip) | ~9 KB |
| Fonts | Inter + Bitter + Sora (hero title), Latin only, self-hosted, no Google Fonts request |

---

## 1. Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve dist/ locally to test the real build
```

Deploy `dist/` to any static host **over HTTPS** (service workers need it; `localhost` also works). `vercel.json` already makes `/contact` work on refresh on Vercel.
On Netlify add a `_redirects` file containing `/* /index.html 200`. On Apache/Nginx, send unknown paths to `index.html`.

---

## 2. Folder structure — what each part is and where to use it

```
sourcecontrol-web/
├── index.html                Page shell. Sets the saved light/dark theme BEFORE first paint (no flash).
├── vite.config.js            Build settings: React chunk + the PWA plugin that makes the service worker (offline).
├── tailwind.config.js        Design tokens → Tailwind (colors read from CSS variables), fonts, animations.
├── postcss.config.js         Tailwind + Autoprefixer (cross-browser CSS prefixes).
├── .env.example              Copy to .env, add your Google Apps Script URL (section 4).
├── vercel.json               SPA rewrite for Vercel.
├── google-apps-script/       Backend for the contact form (Code.gs + setup README).
├── public/                   Served as-is: favicon.svg, icon.svg (source), pwa-192/512.png + apple-touch-icon.png (app icons), robots.txt.
└── src/
    ├── main.jsx              Entry point. Mounts <App/> inside the router.
    ├── App.jsx               Route table. Contact + 404 are lazy-loaded (code-split).
    │
    ├── pages/                One file per route. Pages only assemble sections.
    │   ├── Home.jsx          Hero → Trust → Why → How → Connected → Entry → Platform → Lifecycle → Enterprise → Pricing → CTA
    │   ├── Contact.jsx       Hero → Info cards → Form + sidebar → Explore
    │   └── NotFound.jsx
    │
    ├── components/
    │   ├── layout/           Shown on every page
    │   │   ├── Layout.jsx          Ticker + Header (sticky) + <Outlet/> + Footer
    │   │   ├── AnnouncementBar.jsx Scrolling dark ticker (pauses on hover)
    │   │   ├── Header.jsx          Nav, theme toggle, "Contact us", animated mobile menu
    │   │   ├── Footer.jsx          Link columns, socials, giant watermark
    │   │   ├── ThemeToggle.jsx     Sun/moon button
    │   │   ├── PwaStatus.jsx       Toast: offline / back online / ready offline / new version → Reload
    │   │   ├── ErrorBoundary.jsx   Friendly message if a page fails to load (offline-aware)
    │   │   └── ScrollManager.jsx   Smooth-scrolls to #sections, scrolls to top on page change
    │   ├── home/             One file per Home section (edit layout here)
    │   │   ├── hero/
    │   │   │   ├── HeroStage.jsx   React shell: canvas, counters, model strip, sound, forwards mouse/touch
    │   │   │   ├── HeroTitle.jsx   Gold "SourceControl" title (background-clip: text)
    │   │   │   ├── glyphTexture.js Builds the code-symbol picture that shows inside the letters
    │   │   │   └── game/           The game (see section 5 + game/README.md)
    │   │   │       ├── createGame.js  The "scene": loop, rules, scoring, input
    │   │   │       ├── Chip.js        Falling threat / verified item
    │   │   │       ├── Reticle.js     Square-corner lock-on brackets
    │   │   │       ├── Shard.js       Fracture: breaks a chip into 16 triangles
    │   │   │       ├── Bucket.js, Backdrop.js, effects.js, utils.js
    │   │   └── TrustSection, WhySection, HowSection, ConnectedSection, EntrySection,
    │   │       PlatformSection, LifecycleSection, EnterpriseSection, PricingSection, CtaSection
    │   ├── contact/          Contact page pieces
    │   │   ├── ContactHero.jsx     Headline + animated chat card
    │   │   ├── InfoCards.jsx       Email / meeting / response time
    │   │   ├── ContactForm.jsx     The form (presentational)
    │   │   ├── Field.jsx           Label + input + accessible error message wrapper
    │   │   ├── NextSteps.jsx, HowWeHelp.jsx, ExploreSection.jsx
    │   ├── graphics/         SVG artwork, no image downloads
    │   │   ├── Graph.jsx           Reusable animated node/edge diagram
    │   │   ├── maps.js             Node/edge data for the two governance maps (desktop + phone layouts)
    │   │   ├── Illustrations.jsx   4 "Why" card illustrations
    │   │   └── Mockups.jsx         Canvas / Gateway product windows
    │   └── ui/               Tiny reusable pieces
    │       ├── Reveal.jsx          Fade-up-on-scroll wrapper (`delay` prop for staggering)
    │       ├── Skeleton.jsx        Shimmer placeholder + PageSkeleton (shown while a page downloads)
    │       ├── Logo.jsx, Icon.jsx, NavLink.jsx (SmartLink), SectionHeading.jsx, SocialIcons.jsx
    │
    ├── data/                 ALL COPY lives here — edit text without touching components
    │   ├── home.js           Hero prompts/threats, model list, every Home section's text
    │   └── contact.js        Roles, topics, next steps, "how we help", explore cards
    │
    ├── config/site.js        Brand name, contact email, nav links, footer links, ticker messages
    │
    ├── hooks/
    │   ├── useContactForm.js        Form state, validation, spam checks, submit
    │   ├── useReveal.js             One shared IntersectionObserver for all <Reveal/>
    │   ├── useInView.js             "Is this on screen?" (pauses the canvas off-screen)
    │   ├── useOnlineStatus.js       true/false: is the device online?
    │   ├── useTheme.js              Light/dark, saved in localStorage
    │   └── usePrefersReducedMotion.js
    │
    ├── services/googleSheets.js     Sends the form to Google Sheets (section 4)
    ├── utils/validators.js          Pure validation rules (easy to unit-test)
    └── styles/index.css             Tailwind layers + design tokens + the few custom CSS bits
```

**Rule of thumb:** change *words* in `data/` or `config/`, change *layout* in `components/`, change *colors* in `styles/index.css`.

---

## 3. Styling: Tailwind first, normal CSS when needed

- Layout, spacing, type, hover/transition effects → **Tailwind classes** in the JSX.
- Colors are CSS variables (`--ink`, `--gold`, `--sand`, …) defined in `src/styles/index.css`, exposed to Tailwind as
  `text-ink`, `bg-sand`, `border-line`, `text-gold`, etc. Dark mode only swaps those variables — components don't repeat `dark:` rules.
- **Normal CSS** (in `index.css`) is used where Tailwind is clumsy: `@font-face`, the gold gradient hero wordmark,
  the grid mask, scroll-reveal transitions, dashed-line keyframes, the footer watermark, `.input` form styles and the
  reduced-motion override.
- Reusable component classes (`.btn`, `.btn-primary`, `.card`, `.eyebrow`, `.input`) are defined in `@layer components`.

To rebrand: edit the `:root` and `[data-theme='dark']` blocks in `index.css`.

---

## 4. Contact form → Google Sheet

Flow: `ContactForm` → `useContactForm` (validate) → `services/googleSheets.js` → **Google Apps Script web app** → new row in your Sheet.

**Setup (5 min)** — full steps in `google-apps-script/README.md`:
1. Create a Google Sheet → Extensions → Apps Script → paste `google-apps-script/Code.gs`.
2. Deploy → New deployment → Web app → *Execute as: Me*, *Who has access: Anyone* → copy the `/exec` URL.
3. `cp .env.example .env` and set `VITE_GOOGLE_SCRIPT_URL=<that url>`.
4. Restart `npm run dev` / rebuild. Submit the form → a row appears in the **Contacts** tab (header row is created automatically).

Without the URL: `npm run dev` *simulates* success (console warning) so you can test the UI; a **production build shows a clear
"not configured" error** instead of pretending the message was saved.

**Form behaviour**
- Required: first name, last name, work email, company, phone (7–15 digits), role, topic, consent. Message optional (max 2000).
- Validates on blur and on submit, clears each error as it's fixed, focuses the first invalid field, announces errors to screen readers.
- Spam protection: hidden honeypot field + minimum-fill-time check; the Apps Script re-validates server-side and neutralises
  spreadsheet formula injection (values starting with `= + - @`).
- Company-email-only rule is **off** by default. Set `BLOCK_FREE_EMAIL = true` in `src/utils/validators.js` to reject gmail/yahoo/etc.
- Browsers can't read Apps Script's reply (no CORS headers), so a completed request counts as success. If a row is missing, check
  the Sheet and **Executions** in the Apps Script editor.

---

## 5. The hero: how it works (read this to explain it to someone)

**What the visitor sees:** a dark "code" background, the gold title with symbols inside the letters, and a small game.
Gold *verified* items fall into the four buckets (+1 GOVERNED). Red *threats* fall too: **hover** one and square corner
brackets lock on, **click/tap** and it fractures into pieces (+1 BLOCKED). If a threat reaches the dashed breach line,
the shield drops 12% (this no longer happens in normal play because every threat is scanned and lasered). There is no instruction text on screen on purpose.

**Why plain canvas and not three.js?** three.js is for 3D and costs about 170 KB gzipped. This game is flat, so a 2D canvas is
enough and adds 0 KB. The code is organised the *same way* as a three.js app, which is what makes it easy to explain:

| three.js idea | In this project |
|---|---|
| Scene | `game/createGame.js` — owns every object and the shared numbers (width, breach line) |
| Objects (Mesh) | `Chip`, `Bucket`, `Shard`, `Backdrop`, `Reticle`, effects — each has `update(dt)` and `draw(ctx)` |
| `animate()` loop | `frame()` → `update(dt)` for everything, then `render()` for everything |
| Raycaster | `pickChip()` — "which chip is under the pointer?" |
| Clock delta | `dt` — seconds since last frame (capped at 50 ms) so speed is the same on every device |

**Life of a threat chip (auto-laser version)**
1. `spawn('threat')` creates a `Chip` at the BOTTOM of the "SourceControl" title (`scene.emitter`, measured by `HeroStage`), anywhere along the word. It fades in as it comes out.
2. It falls (`vy += gravity*dt; y += vy*dt`) and drifts sideways toward a random `goalX`, so threats spread across the screen.
3. At its `scanAt` height the **scan** starts (0.6 s, `Chip.drawScan`): a bright line sweeps down and back up over the chip, with a soft trail, a "SCANNING . THREAT" caption and red square brackets closing in. The chip stops while it is scanned.
4. Scan ends -> `scene.autoBlock(chip)` -> `chip.lock()` (white brackets, grey chip) + `fireLaser(chip)`: a `Laser` (`game/Laser.js`) starts at the bottom edge of the title, straight above the chip. **No tap is needed.** Tapping a threat before its scan just fires the laser sooner.
5. `glitch` (0.12 s): the label scrambles into symbols while the chip fades.
6. `destroyThreat()` -> `fracture()` (16 shards), sparks, two shockwaves, a "BLOCKED" tag, `blocked++`.
7. The old dashed horizontal breach line is removed. `breach()` stays only as a safety net and should never trigger now.

**Life of a verified chip:** comes out of the title bottom, glides toward its bucket (`x += (target - x) * dt*1.4`), gets the same scan on the way (cyan line, "VERIFIED" popup), reaches the rim → `catchSafe()` → `governed++`.

**React vs the game:** the game owns fast-changing data (positions). React only hears when a *score* changes
(`onStats` → `setStats`), about once a second, so the page never re-renders 60 times a second.

**The background:** symbols are painted **once** onto a hidden canvas; each frame we copy that picture (one `drawImage`) and
re-paint 6 random cells so the code "flickers". Stars, diamonds and the floor lines are drawn on top.

**The gold title (`HeroTitle.jsx` + `.hero-wordmark` in `index.css`)** — pure CSS, no canvas:
1. `glyphTexture.js` makes a tile of random symbols as an SVG data-URI → stored in the CSS variable `--glyphs`.
2. `background-image: var(--glyphs), linear-gradient(gold)` — symbols layered over a gold gradient.
3. `background-clip: text` cuts that background to the letter shapes; `color: transparent` reveals it.
4. A slow `glyph-drift` keyframe moves the symbols; it pauses when the hero is off screen.
Phones stack "Source / Control"; md+ shows one line (`block md:inline`).

**Performance:** loop pauses when the hero is off screen or the tab is hidden; pixel ratio capped at 2; no `shadowBlur`
(glow = wide faint outlines); at most 16 chips and 240 effects; "reduce motion" shows one still frame.

**Flow dots (maps and Gateway mockup)** — small dots travel along each connection line to show data flow:
- `graphics/FlowDot.jsx`: a glowing dot using SVG `<animateMotion>` along the line's path (no JS per frame) plus a fade in/out.
- `graphics/Graph.jsx`: draws each node as a card and puts 1–2 `FlowDot`s on every edge (delays are staggered so dots don't move in sync). The dashed lines also "march" in the flow direction (`.edge` in `index.css`).
- `graphics/Mockups.jsx` (`GatewayMock`): branches coloured green/green/red, with dots running through the gateway.
- `hooks/useSvgAnimation.js`: pauses all SVG animation when the diagram is off screen or the user prefers reduced motion (saves battery).
- Speed/spacing: `dur` and `begin` in `Graph.jsx`; per-edge override with `dur` or `flow: true` (2 dots) in `maps.js`.

**Tweak it:** words → `data/home.js` (`HERO_SAFE`, `HERO_THREATS`, `HERO_BUCKETS`); spawn rates → `update()` in `createGame.js`;
fall speed → `gravity` in `Chip.js`; shield loss/recharge → `breach()` / `update()`; title colours → `.hero-wordmark` in `index.css`.

---

## 5b. Offline support, skeletons and fallback

**Goal:** after one visit the site still opens — and reloads — with no internet.

**How (service worker):**
- `vite-plugin-pwa` (config in `vite.config.js`) runs at build time. It lists every file the site needs (21 files, ~470 KB) and
  generates `dist/sw.js`, a *service worker*: a small script the browser keeps that sits between the page and the network.
- On the first visit the worker saves those files in the browser's Cache Storage. Later, if the network is gone, it answers
  from the cache — including a hard reload and opening `/contact` directly (`navigateFallback: '/index.html'`).
- `App.jsx` quietly downloads the Contact page after Home settles, so it is also saved (and "Contact us" is instant).
- `PwaStatus.jsx` shows a small toast: *Ready to work offline*, *You're offline — showing the saved version*, *Back online*,
  and *A new version is available → Reload*. Updates wait for the visitor's tap (`registerType: 'prompt'`) so a page is never
  swapped under them. It checks for a new version every hour.
- Manifest + icons (`public/pwa-*.png`) let phones "Add to Home screen" and open it like an app.
- Contact form offline: `services/googleSheets.js` says "You're offline — your details are still in the form" and nothing is lost.

**Important:** the service worker only exists in a **production build**. To test: `npm run build && npm run preview`, open the
site once, then in DevTools → Network tick *Offline* (or turn on airplane mode) and reload. Different browsers/devices each
need one online visit first. Safari may clear saved sites after about a week without a visit.

**Skeleton loading**
- `index.html` contains a tiny HTML/CSS skeleton (dark hero + header) that appears *before any JavaScript loads*; React replaces it.
- `components/ui/Skeleton.jsx` → `PageSkeleton` is the fallback of `<Suspense>` in `Layout.jsx`. While a page's code downloads,
  header and footer stay and only the page area shimmers.

**Fallback (error screen):** `ErrorBoundary.jsx` wraps the page area. If a page can't load (e.g. offline and never saved) it
shows "You're offline" / "This page didn't load" with *Reload page* and *Go home* instead of a blank screen.

---

## 6. Performance & compatibility — what's already done

- Route-level code splitting (Contact/404 lazy), vendor chunk for React, Latin-only self-hosted fonts with `font-display: swap`.
- One shared IntersectionObserver for all scroll reveals; canvas **pauses when off-screen or the tab is hidden**; pixel ratio capped at 2;
  no `shadowBlur`; particle and chip counts capped.
- Honors `prefers-reduced-motion` (static hero frame, no reveal motion).
- Cross-browser: Autoprefixer; manual rounded-rect path instead of `ctx.roundRect` (older Safari); `grid-template-rows` menu animation
  degrades gracefully; theme set before paint.
- Accessibility: skip link, labelled controls, `aria-invalid`/`role="alert"` errors, visible focus rings, keyboard-operable menu.
- Responsive: phone / tablet / desktop layouts; the two governance diagrams have separate compact phone layouts so labels stay readable.

---

## 7. Things to review / replace

This build was made from your screen recordings (text read from video frames), not from the live site's code:

- **Logo** is a redrawn two-ring mark + wordmark — swap in the real logo in `components/ui/Logo.jsx` and `public/favicon.svg`.
- **Email** `hello@sourcecontrol.ai` (`config/site.js`) is a placeholder — I could not see a real address in the recordings.
- **Legal and social links** (Terms, Privacy, Refund, Copyright, LinkedIn/Instagram/Facebook/X) point to `#` — add real URLs in `config/site.js` / `Footer.jsx`.
- **Agent Gateway** and **Canvas** nav items both scroll to the "Start where AI enters" section (no separate pages were shown).
- Small copy details in dense parts of the recordings (graph labels, some card text) were reconstructed; compare against the live site.
- No analytics, cookie banner or CAPTCHA is included. For stronger bot protection add Cloudflare Turnstile in `ContactForm.jsx`
  and verify the token in `Code.gs`.
