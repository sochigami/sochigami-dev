# sochigami website — plan

Draft · updated 18 Dec 2026 · source: `sochigami_brand_kit.pdf` (Brand Kit 2026, palette revised 18 Dec 2026)

---

## 1. The idea in one line

**The site is a chatterbox.** The brand symbol is an origami chatterbox with four people on its four points. The site uses the same toy as its map: four points, four colours, four sections, and nothing at the centre.

| Point colour | Section | Brand line it carries |
|---|---|---|
| Sand `#F29FB2` (lead) | Therapy (booking) | "Therapy is a team sport." |
| Sky `#3FA0F0` (lead) | Events | "Everyone belongs." |
| Sun `#F7C531` (accent) | Inspirations | "Research first. Then play." |
| Moss `#3FAE6A` (accent) | Moodboard | "Non-conforming is a perfectly good shape." |

The homepage holds them together. Every page has the same flat four-way nav, so no section sits above the others. The brand kit makes Sky and Sand the lead colours, so they go to the two sections where people take action (booking and events). Sun and Moss, the accents, go to the two browsing sections.

## 2. Feel: how "playful, minimal, mindful, critical" turns into design rules

**Minimal**
- Palette (brand kit, latest version):

  | Name | Colour | Darker shade | Role |
  |---|---|---|---|
  | Sky | `#3FA0F0` | `#397DB6` | Lead: grounds, heads |
  | Sand | `#F29FB2` | `#BA7D89` | Lead: grounds, heads |
  | Sun | `#F7C531` | `#BE982C` | Accent |
  | Moss | `#3FAE6A` | `#398755` | Accent |
  | Kraft Paper | `#F4E6CC` | `#DAC4A0` | Paper ground |
  | Cocoa | `#2A2420` | n/a | Text, dark ground |

- Mostly Kraft Paper ground with Cocoa text. Sky or Sand can fill a whole section as a ground; Sun and Moss stay small (tags, folds, highlights).
- **Text on colour is always Cocoa** (brand rule). It passes WCAG AA on every colour: about 5.5:1 on Sky and Moss, 7.6:1 on Sand, 9.5:1 on Sun, 12.4:1 on Kraft Paper.
- A colour never sits directly on its own colour (brand rule).
- Lots of white space ("Space to breathe"). One idea per screen on the homepage.

**Origami / playful**
- Light comes from the left: left faces take the colour, right faces take its darker shade. Cards, buttons and folds follow this everywhere, so the whole UI looks folded rather than shadowed.
- Edges slightly bowed like cut paper (subtle SVG clip paths), and crease lines where shapes overlap.
- Interactions are folds: cards unfold to open, sections crease in on scroll, page changes feel like turning a flap.
- Small hidden plays: drag the chatterbox, fold a stereotype into a paper plane (see §4).

**Mindful**
- Nothing auto-plays, nothing flashes, no pop-ups, no countdowns, no "only 2 slots left".
- Slow, eased motion (400–700 ms). Full `prefers-reduced-motion` support: folds become simple fades.
- A "breathe" moment is always one tap away (see Homepage).

**Informed / critically playful**
- Every Inspiration says what it rests on (evidence tag, source, date).
- Plain, warm copy in the brand voice: invite, never instruct. Sentence case.
- Words we use: personal development, relationships, belonging, unfold, your pace. Words we skip: fix yourself, broken, normal, optimise, hustle, growth.

**Type**
- Headings: Bricolage Grotesque ExtraBold, 1.1 line height, tight tracking.
- Body: Atkinson Hyperlegible Next, 1.5 line height. Fallback Noto Sans Devanagari for Indian scripts.
- Display letters only for the wordmark and very short headlines, from the supplied artwork.

## 3. Hosting and tech (GitHub Pages + Hostinger domain)

GitHub Pages serves **static files only**. That is fine for this site, as long as booking and forms are handled by a hosted tool that we embed.

**Framework: Astro**
- Builds plain static HTML (fast, good for SEO, works without JS).
- Small interactive "islands" only where needed (chatterbox, moodboard, breathe).
- Content collections: events, inspirations and moodboard items are Markdown/JSON files in the repo, so updating the site is a commit (or an edit in GitHub's web editor).
- Deploy with the official GitHub Actions workflow for Pages on every push to `main`.

**Domain on Hostinger → GitHub Pages**
1. In the repo: Settings → Pages → Source: **GitHub Actions**, then Custom domain → `[yourdomain]`. (No `CNAME` file needed: GitHub ignores it when deploying with Actions.)
2. In Hostinger DNS for the apex domain, add A records:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   (and optionally AAAA: `2606:50c0:8000::153`, `…8001::153`, `…8002::153`, `…8003::153`).
3. Add a CNAME record: `www` → `[github-username-or-org].github.io`.
4. Remove Hostinger's default parking A/CNAME records so they don't clash.
5. Verify the domain in GitHub (account/org settings → Pages → verified domains) to stop domain takeover.
6. Tick "Enforce HTTPS" once the certificate is issued (can take up to 24 h after DNS settles).

**Booking and forms (no server of our own): Zoho Bookings ✅ decided 17 Dec 2026**
- Zoho Bookings (part of Zoho One) handles therapist calendars, reminders, video links and payments. The site only embeds it.
- **Therapy:** one-on-one services (e.g. "First conversation", "Individual session"), each with its own length, fee and online/in-person option.
- **Events:** group-booking services, one per event, with a seat limit. Event pages link to or embed that service.
- **Embedding:** use the widget/embed code from Bookings (Share → Embed) inside a `ZohoBooking.astro` component, with a plain "Open booking page" link as a fallback if the iframe is blocked or JS is off.

**Zoho Bookings setup checklist**
1. Create a workspace "sochigami" in the Zoho account that will own the data (India data centre, `zohobookings.in`).
2. Add staff (therapists) and connect their Google or Zoho calendars so busy times are blocked.
3. Create services: session types for therapy, group bookings for events. Set buffers between sessions and a cancellation window.
4. Booking form: name, email or [Mobile], preferred language, and a required consent checkbox linking to `/privacy`. No clinical questions.
5. Video: Google Meet or Zoho Meeting for online sessions.
6. Payments (if paid): connect Razorpay; set fees in ₹; set a refund rule and show it on the Therapy page.
7. Notifications: edit email/SMS templates into the brand voice (warm, plain, sentence case; no "fix yourself" language).
8. Branding: Kraft Paper background, Cocoa text, Sand as accent; upload the symbol.
9. Copy the embed code and service links into the site config (`src/config/booking.ts`).

**Privacy (therapy = sensitive personal data, DPDP Act 2023)**
- The website itself collects **nothing**: no forms posted to GitHub, no tracking cookies.
- Booking intake asks the minimum (name, contact, preferred time). No clinical questions on the public form; those happen with the therapist.
- Clear consent notice and privacy page: what is collected, why, where it is stored (Zoho), how to withdraw consent, grievance contact.
- Analytics: none at launch, or a cookieless option only if needed.

## 4. Pages

### Homepage — "Breathe. Unfold slowly."
1. **Hero:** the chatterbox symbol, large, on Kraft. Tap or drag to open and close it like the real toy. Each opening reveals one of the four heads; tapping a head goes to that section. Under it: "Unfold your mind and thinking with us."
2. **Who we are:** two short sentences from the brand kit, plus the keyword strip (psychology, therapy, research, breathe, non-conforming…) as small folded paper tags.
3. **Four points:** four folded cards (one per section), each with its brand line. Unfold on hover/focus to show a one-line preview (next event, newest inspiration, etc.).
4. **Breathe:** a paper square that slowly folds and unfolds at breathing pace (e.g. 4 s in, 6 s out). Optional, starts only when tapped.
5. **What we stand for:** six values as a grid of creased tiles (Breathe, Think critically, Informed, Non-conforming, Research-led, Breaking stereotypes).
6. **Footer:** "Everyone belongs." Nav, privacy, contact, sibling studios (glitchCutlet, betterLife), crisis helpline.

### Therapy — Sand
- Opening line: "Therapy is a team sport."
- **How it works** in three folds: choose a session type → pick a time → meet (online or in person).
- **Who you'll meet:** therapist cards (photo or illustrated head, approach, languages, pronouns if they wish).
- **Session types and fees** (₹), with any sliding-scale or concession note.
- **Book:** embedded Zoho Bookings.
- **Questions people ask:** first session, confidentiality, cancellations.
- **Not for emergencies:** a calm, always-visible note pointing to Tele-MANAS (14416) and local emergency services.

### Events — Sky
- **Upcoming** as a list of paper tickets: date (DD MMM YYYY), time, place or online, price or free, "who it's for".
- Filters as fold-out tabs: workshops, circles, talks, online/in person.
- Each event page: description, accessibility info, "add to calendar" (.ics file generated at build time), register button (Zoho).
- **Past events** below, folded smaller, with notes or photos.
- Data: one Markdown file per event in `src/content/events/`.

### Inspirations — Sun
The critical-thinking corner: books, papers, talks, tools and ideas the team finds useful.
- Cards with type (read / watch / listen / try), topic and an **evidence tag**: *well researched · promising · personal view · we're unsure*.
- Each card answers three short prompts: *What is it? What does it rest on? What we'd ask it.*
- Filter by topic and type. No infinite scroll; a calm paged grid.
- Data: `src/content/inspirations/`.

### Moodboard — Moss
A playful visual board: colour, paper, textures, photos "in the wild", quotes, sketches.
- A loose, slightly tilted collage of paper pieces. Drag pieces around (purely for play; resets on reload), or switch to a tidy grid view (also the reduced-motion and keyboard view).
- Tap a piece to unfold it: caption, credit, link.
- Easter egg: "We fold stereotypes into paper planes." Type or pick a stereotype, it folds into a plane and flies off the page.
- Data: images in `src/assets/moodboard/` + a JSON list with alt text and credits (alt text required).

### Supporting pages
About (lab, team, sibling studios), Privacy & consent, Contact, 404 ("This fold doesn't lead anywhere. Yet.").

## 5. Site structure

```
/                 Home
/therapy          Therapy + booking
/events           Upcoming + past
/events/[slug]    Event detail (+ .ics)
/inspirations     Inspirations grid
/moodboard        Moodboard
/about  /privacy  /contact  /404
```

```
sochigami-dev/
├─ public/            favicon, logo SVGs (supplied artwork only)
├─ src/
│  ├─ content/        events/, inspirations/, moodboard.json
│  ├─ components/     Chatterbox, FoldCard, Breathe, Nav, Footer, Ticket
│  ├─ layouts/        Base.astro
│  ├─ pages/          one file per route
│  └─ styles/         tokens.css (brand colours, type, spacing, fold shades)
└─ .github/workflows/deploy.yml
```

## 6. Accessibility and quality bar
- WCAG 2.2 AA. All interactions work by keyboard and screen reader; every play element has a plain alternative.
- Respect reduced motion. No information conveyed by colour alone.
- Logo: symbol ≥ 28 px, lockup ≥ 160 px, clear space of x on all sides.
- Lighthouse 95+ on performance and accessibility; pages under ~200 KB before images.
- Self-host fonts (subset) rather than loading from Google Fonts.

## 7. Build order
1. **Foundations:** repo, Astro, deploy workflow, Hostinger DNS, design tokens, fonts, base layout, nav, footer.
2. **Homepage:** static version first, then the chatterbox interaction and breathe.
3. **Therapy:** content + Zoho Bookings embed + privacy page (needed before booking goes live).
4. **Events:** content collection, list, detail, .ics.
5. **Inspirations:** collection, cards, filters.
6. **Moodboard:** grid view first, then collage and drag, then paper plane.
7. **Polish:** motion pass, accessibility audit, copy review against "Our words", launch.

## 8. Open questions
1. ~~Booking tool~~: **Zoho Bookings** (decided 17 Dec 2026).
2. **Therapy details:** how many therapists; online, in person or both; paid, free or sliding scale?
3. **Events:** free or paid; do they need registration?
4. ~~Domain~~: **www.sochigami.com** (bare domain redirects), verified for the sochigami GitHub org, HTTPS enforced (18 Dec 2026).
5. ~~GitHub~~: **public repo `sochigami/sochigami-dev`** (decided 18 Dec 2026).
6. **Assets:** can we get the logo, symbol and wordmark as SVGs, plus any photos for the moodboard?
7. **Languages:** English only at launch, or Kannada/Hindi too?
