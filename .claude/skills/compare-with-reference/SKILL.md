---
name: compare-with-reference
description: >
  Run a structured visual/behavioral audit of this Airbnb-clone app against the live
  reference (https://airbnb-clone-umber-two.vercel.app), and fix whatever is found to be
  different. Use when the user says things like "check pixel by pixel", "compare with the
  reference", "does this match the actual site", or names a specific section that might be
  off. Takes an optional argument naming the section to focus on (e.g.
  "/compare-with-reference booking card"); with no argument, sweeps the whole listing page.
---

# Compare with reference

This project is a pixel-accuracy take-home clone of a real, already-deployed Airbnb
listing page. The reference is the single source of truth — not assumptions, not memory
of what the code "should" do.

## What to do

1. If an argument was given, scope the audit to that section (e.g. "booking card",
   "photo tour", "calendar"). Otherwise, sweep the full page section by section: header,
   hero photo grid, overview/guest-favourite, sleeping arrangements, amenities, calendar,
   booking card, reviews, rating breakdown, location/map, host section, things-to-know,
   nearby stays, and the Photo Tour and Lightbox overlays.
2. Delegate the actual comparison-and-fix work to the `pixel-reference-auditor` subagent
   — it already encodes the environment quirks (unreliable screenshots, stale HMR tabs,
   flaky programmatic scroll/click in this sandbox) discovered the hard way earlier in
   this project, and the computed-style-diffing methodology that actually works here.
3. After the subagent reports back, summarize concretely for the user: what was checked,
   what was found different (with the actual before/after values), and what's still
   unverified (e.g. anything blocked by the reference site's bot-protection or click
   flakiness).

## Ground rules (apply even if not delegating)

- Verify against the live reference before changing or defending any code — do not
  reason from memory about what a component "should" look like.
- A screenshot in this sandbox can fail to render; prefer `getComputedStyle` /
  `getBoundingClientRect` / DOM diffing between a reference tab and a clone tab.
- Before concluding a console error is real, reproduce it on a **freshly opened** tab —
  long-lived tabs accumulate stale-HMR noise after many edits.
- Run `npx tsc --noEmit` and `npx eslint --fix` on every changed file before considering
  a fix done.
- Only fix confirmed differences. Don't refactor, don't add unrelated polish, don't
  invent pixel values you haven't actually measured on the reference.
- Commit each verified, independent fix as its own commit with a description of what
  differed and why (only when the user has asked for commits).
