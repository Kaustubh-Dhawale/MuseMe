---
name: verify
description: Build, run, and drive the MuseMe app end-to-end to verify changes at the browser surface.
---

# Verifying MuseMe

MuseMe is a Next.js (App Router) + Tailwind v4 mobile-first web app. The
surface is the browser at a ~390px viewport.

## Build & launch

```bash
npm run build                      # must pass first; also runs TypeScript
npm run start -- --port 3311      # production server (background it)
npm run lint                       # eslint; note: piping to tail masks the exit code
```

## Drive it (Playwright + preinstalled Chromium)

Use `playwright-core` with `executablePath: "/opt/pw-browsers/chromium"` and
viewport `{ width: 390, height: 844 }`. Do not run `playwright install`.

Flows worth driving:

1. **Onboarding**: fresh state → `/` redirects to `/onboarding`; click an
   instrument name (`getByText("Guitar", { exact: true })`) → lands on `/`.
2. **Learning path**: nodes expose `aria-label="<title> — locked|active|completed"`.
   Click the active one to start a lesson.
3. **Lesson engine**: answer multiple-choice via option button text, then the
   footer `Check` button. Feedback footer shows "Nice!"/"Not quite". Wrong
   answers decrement the hearts counter (last `header span`).
   - **Success modal and footer both have a "Continue" button** — scope
     selectors: `page.locator("footer").getByRole("button", { name: "Continue" })`
     vs `page.getByRole("dialog", { name: "Lesson complete" })…`.
4. **Tap-match boards**: SVGs with `aria-label="Fretboard"` / `"Piano keyboard"`.
   - Fretboard tap targets are `g:has(rect)` groups ordered string-major:
     index = `string * (frets + 1) + fret` (string 0 = lowest pitch).
   - Keyboard white keys are the first 7 `rect`s in order C D E F G A B.
   - Click with `{ force: true }` (transparent SVG hit areas).

## State

Progress persists in `data/progress.json` (gitignored) via `/api/progress`.
Reset state between runs with `rm -rf data/` (server re-creates it) or the
Profile tab's "Reset progress" button.
