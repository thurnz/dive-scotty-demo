# AGENTS.md

Guidance for AI coding agents working in this repository. Read this before making changes.

## Project Overview

- **Name:** DiveScotty redesign (demo site)
- **Purpose:** A redesign of https://www.divescotty.com, the site of Scotty's Action Sports Network (SASN). SASN is a PADI certified dive center since 1993, with 30+ years teaching SCUBA. It offers diving courses, water sports, island tours and freediving in Mactan (Cebu), Panglao (Bohol) and Boracay. The audience is foreign and local tourists who love beaches and diving. The new site should look modern and professional while keeping the existing images, logo and content.
- **Stack:** Next.js (App Router), React, TypeScript (strict mode), Tailwind CSS, Vitest
- **Package manager:** npm only. Never mix lockfiles (`package-lock.json` is the source of truth).
- **Node version:** see `.nvmrc` / `engines` in `package.json`

## Commands

Run these from the repo root.

| Task                    | Command            |
| ----------------------- | ------------------ |
| Install deps            | `npm install`      |
| Dev server              | `npm run dev`      |
| Production build        | `npm run build`    |
| Start production server | `npm run start`    |
| Lint                    | `npm run lint`     |
| Type check              | `npx tsc --noEmit` |
| Format                  | `npm run format`   |
| Tests                   | `npm test`         |

**Before finishing any task**, run lint, type check and tests (and build if you touched config, routing or data fetching). Do not report a task as done if any of these fail.

## Project Structure

```
src/
  app/              # Routes, layouts, loading/error states (App Router)
    api/            # Route handlers (e.g. contact form)
  components/
    ui/             # Generic primitives (Button, Card, Badge)
    features/       # Feature components (Hero, ExperienceGrid, LocationCard)
  data/             # Typed content files (experiences, locations, courses, contacts)
  lib/              # Utilities, helpers
  hooks/            # Custom React hooks
  types/            # Shared TypeScript types
  styles/           # Global styles
public/
  images/           # Existing site photos and logo (see Content rules)
docs/design/        # Approved mockups
```

- Use the `@/` alias for imports from `src/` (e.g. `import { cn } from "@/lib/utils"`).
- Colocate component-specific files (tests, helpers) next to the component.

## Skills

Project-specific skills live in `.agents/skills/`. Each skill is a folder containing a `SKILL.md` that describes when and how to use it.

- Before starting a task, check `.agents/skills/` for a relevant skill and follow its instructions.
- If a skill conflicts with this file, ask before proceeding.

## Code Style & Conventions

### TypeScript

- `strict` mode is on. **Never use `any`**; use `unknown` and narrow, or define a proper type.
- Avoid non-null assertions (`!`) and `@ts-ignore`. If unavoidable, use `@ts-expect-error` with a comment explaining why.
- Prefer `type` for unions and props, `interface` when extension/merging is needed.
- Validate external data (form input, env vars) at the boundary, e.g. with Zod.
- Use explicit return types for exported functions.

### React

- Function components only.
- Keep components small and focused. Extract logic into hooks when a component grows past ~150 lines.
- Don't use `useEffect` for things that can be derived during render or handled in event handlers.
- Always provide stable, unique `key` props in lists (never array index for dynamic lists).
- Props are typed explicitly; destructure in the function signature.

### Next.js

- **Default to Server Components.** Add `"use client"` only for state, effects, event handlers or browser APIs, and push it as far down the tree as possible.
- Use `next/image` for images, `next/link` for internal navigation and `next/font` for fonts.
- Define metadata via the `metadata` export or `generateMetadata`, not manual `<head>` tags. Carry over the SEO intent of the current site (title, description, Open Graph image) with typos fixed.
- Use Server Actions or route handlers for mutations; validate on the server.

### Naming

- Components & types: `PascalCase` (`LocationCard.tsx`)
- Hooks: `camelCase` prefixed with `use`
- Utilities & variables: `camelCase`
- Constants: `SCREAMING_SNAKE_CASE`
- Route folders and non-component files: `kebab-case`

## Styling

- Styling is done with **Tailwind CSS** utility classes. Don't add CSS Modules or CSS-in-JS.
- Use theme tokens from the Tailwind config; avoid arbitrary values (`w-[137px]`) when a token exists.
- Use the `cn()` helper (`clsx` + `tailwind-merge`) in `src/lib/utils.ts` for conditional classes.
- Build responsive, mobile-first layouts (base styles first, then `sm:`, `md:`, `lg:`).
- Keep global CSS minimal: Tailwind directives, CSS variables and base resets only.
- Extract repeated class combinations into components, not `@apply` blocks.

## Design Direction

This is a redesign of an existing site. Keep its content, logo and images, but make it look and feel noticeably more modern and professional. It must **not** look like a generic AI-generated template.

### Brand voice

- Warm, adventurous, trustworthy. Experience-led: 30 years of teaching, safe and friendly for beginners, thrilling for advanced divers.
- Short, plain-spoken headlines. Reuse the site's own lines (e.g. "If it's under water, on water, or above water, we do it!").

### Visual style (approved mockup)

- Dark, immersive underwater hero that runs full width, edge to edge, behind the nav. No rounded outer frame around the hero.
- Below the hero, a light sand body with white cards and generous whitespace.
- **One typeface across the whole site: Raleway**, loaded via `next/font` (weights 200 to 700, plus italic 200). Headings are light (300) and card titles are semibold (600). Use weight 200 only for the large hero headline; keep body text at 400 or heavier for legibility. Do not add a second font family. Do not use Inter, Roboto, Arial, Fraunces or Plus Jakarta Sans.
- One cohesive icon set (Lucide). No emoji as icons.
- Real photography from the current site. No stock illustrations or abstract blobs.
- Motion is subtle and purposeful (hover states, fade/slide on scroll). Respect `prefers-reduced-motion`.

### Color tokens

Define these once as Tailwind theme tokens and never hardcode hex values in components. Values come from the approved mockup.

| Token         | Hex       | Use                                              |
| ------------- | --------- | ------------------------------------------------ |
| `ink`         | `#0B2A3C` | Main text on light, dark nav/CTA background      |
| `deep`        | `#0A2236` | Bottom of hero gradient, page stage              |
| `abyss`       | `#07202E` | Footer                                           |
| `ocean`       | `#123A57` | Mid hero gradient                                |
| `surf`        | `#2B5C78` | Top hero gradient                                |
| `teal`        | `#0E5E73` | Photo placeholder / feature surfaces             |
| `teal-600`    | `#0A6670` | Links, "Learn more" text on light                |
| `teal-100`    | `#E6F3F5` | Tag chips on light backgrounds                   |
| `aqua`        | `#7FD6DE` | Eyebrow text on dark                             |
| `coral`       | `#E8604C` | Primary CTA                                      |
| `sand`        | `#F7F3EA` | Page background                                  |
| `sand-border` | `#E5DECF` | Card borders                                     |
| `muted`       | `#44606E` | Secondary text on light                          |

- Check text contrast (WCAG AA). CTA text on `coral` is `ink`.
- Add lighter and darker shades as needed for hover and border states, derived from these tokens.

### Approved mockup decisions (do not revert)

- Nav lives on the hero: circular outlined logo at left, centered wide-tracked uppercase links, one frosted-glass **"Book now"** button at the far right, all on one row on desktop.
- No video thumbnail in the hero.
- Hero left column: eyebrow ("PADI certified dive center since 1993"), huge thin headline "30 years teaching *SCUBA diving.*" (italic on the emphasized words), short intro copy.
- No hero right column. The mockup's frosted stats pill, prev/next arrows and "Try Scuba Diving" card were removed after approval; this overrides `docs/design/`, so do not add them back.
- A left rail holds social icons (Instagram, Facebook, TripAdvisor).
- **Glassmorphism is allowed only in the hero**, as approved in the mockup. Do not use it elsewhere.

### Avoid (the "generic AI site" look)

- Purple/blue gradients outside the underwater hero, glowing orbs
- Identical three-column icon feature cards
- Overly rounded everything with soft drop shadows
- Lorem ipsum or vague marketing copy
- Invented stats (the "500+ students" from the inspiration reference was deliberately dropped)

### Page sections (homepage, top to bottom)

1. **Hero** with nav (see above).
2. **Trust strip:** PADI since 1993, GUE courses, 20 to 40 minutes from the airports, TripAdvisor reviews.
3. **Experiences:** eight cards (Scuba Diving, Try Scuba Diving, Helmet Diving, Technical Diving, Parasailing, Sunset Cruises, Game Fishing, More Watersports), each with a photo, short text and a "Learn more" link.
4. **About Scotty's Action Sports Network:** photo, intro copy and course tags (Freediving, Recreational diving, Technical diving, Closed Circuit Rebreather).
5. **Locations:** Mactan (Cebu), Panglao (Bohol), Boracay, each with a short description and support hours.
6. **More PADI courses:** Advanced Open Water Diver, Nitrox + Advanced package, Peak Performance Buoyancy, Banana Boat.
7. **Contact CTA:** call, WhatsApp, contact/support, FAQ, become a pro diver.
8. **Footer:** headquarters address, links, language links, copyright.

### Mobile first

Most visitors are tourists on phones. Navigation, the Book now action, call, WhatsApp and directions must work well on small screens. Keep touch targets at least 44px.

## Content Rules

- **Keep the existing content, logo and images.** Source: https://www.divescotty.com. Do not invent prices, stats, course details or tour info.
- Logo: `https://www.divescotty.com/favicon/scotty-black.png` (also `images/whatsapp/scottys-logo.png`). Photos live under `/images/pictures/<category>/320/` and `/images/watersports-menu/`. Download and place them in `public/images/`, serve through `next/image`, and write real `alt` text. Until an image is added, mark placeholders clearly.
- Keep content in typed data files under `src/data/`, not hardcoded in JSX.
- Fix typos from the original when carrying text over (examples seen: "water wports" in the social description, "Subscibe", "yatch", "intership", "Scotty‘s" with a wrong quote mark, "Fun game fish").
- Remove dead integrations from the original (e.g. the Google+ share link).
- The current site is available in English, Chinese, French, Japanese, Russian, German and Tagalog on separate subdomains. For now keep English only and link the language options to the existing subdomains. Do not add i18n routing without asking.
- **Flag inconsistencies, don't guess.** Examples to confirm with the client: "30 years" of teaching vs PADI certified since 1993 vs "© 1986-2026" in the footer.

### Contacts (from the current site)

- Headquarters: Scotty's dive center and watersports (c/o Shangri-La's Resort and Spa), Punta Engaño Road, Mactan island, Lapu-Lapu City 6015, Cebu, Philippines
- Main phone: (+63) 917 631 2960. WhatsApp: +63 917 620 0336
- Support lines: Mactan front office (7am to 7pm), Panglao Bohol (8am to 6pm), Boracay front office (7am to 7pm). Verify numbers and hours with the client before launch.

## Design Reference

Approved mockups live in `docs/design/`. Use them as the reference for layout, hierarchy and spacing.

- Build with the Tailwind tokens and font defined in this file. Don't eyeball colors from pixels.
- If the mockup and this file conflict, ask before proceeding.
- If you can't view images, rely on the section list and decisions above, and ask if something is unclear.

## Accessibility & Quality

- Use semantic HTML (`<nav>`, `<main>`, `<button>`, etc.) before reaching for ARIA.
- All images need meaningful `alt` text (empty `alt=""` for decorative). Icon-only buttons need `aria-label`.
- Interactive elements must be keyboard accessible with visible focus states.
- Text over photos needs a dark overlay so it passes WCAG AA.
- Watch Core Web Vitals: avoid layout shift, lazy-load below-the-fold images, keep the hero image optimized and prioritized, minimize client JS.

## Testing

- Test framework: **Vitest** with React Testing Library (`jsdom` environment); Playwright for e2e if added later.
- Test behavior the user sees, not implementation details.
- Add or update tests for any new logic or bug fix.
- Name tests `*.test.ts(x)`, colocated with the source file.

## Environment & Secrets

- Never commit secrets. Use `.env.local` for local values; keep `.env.example` up to date with every variable (no real values).
- Only variables prefixed `NEXT_PUBLIC_` are exposed to the browser.
- Access env vars through a single validated module (`src/lib/env.ts`).

## Git & PR Workflow

- Branch naming: `feat/…`, `fix/…`, `chore/…`
- Commit messages: Conventional Commits (`feat: add locations section`)
- Keep PRs focused and small. Describe what changed and why.

## Boundaries

### Always

- Match existing patterns in the codebase before introducing new ones.
- Make the smallest change that solves the problem.
- Run lint, type check and tests before finishing.

### Ask first

- Adding or upgrading dependencies
- Changing build config (`next.config`, `tsconfig`, ESLint/Prettier rules)
- Restructuring folders or changing routing
- Adding i18n, a booking system, payments or a CMS

### Never

- Commit secrets or `.env*` files with real values, or generated build output
- Edit lockfiles by hand
- Disable lint or type rules to make errors go away
- Delete or skip failing tests without explanation
- Modify files in `node_modules`, `.next` or other generated directories

## Open Questions

Unresolved client questions are tracked in `docs/client-questions.md`. Don't guess answers; if a task depends on one, ask.

## Notes for Agents

- If requirements are ambiguous, ask a clarifying question instead of guessing.
- When making a non-obvious decision, leave a short comment explaining _why_, not _what_.
- Summarize what you changed and anything you didn't verify at the end of each task.
