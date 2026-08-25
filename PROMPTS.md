# PROMPTS.md — Build Log & Verification Trajectory

Log of prompts and step-by-step verification milestones for building the
pixel-accurate Airbnb Listing Page clone against the reference
(https://airbnb-clone-umber-two.vercel.app), using Claude Code.

Earlier sessions (not covered in detail below) scaffolded the base clone —
project setup and a first layout/spacing pass. What's logged here is the
refinement pass: reference verification, bug-fixing, accessibility, and
submission packaging.

---

## Prompt Sequence & Execution Steps

### Step 0: Verification methodology

- **Problem:** The coding sandbox's browser pane could not reliably composite
  screenshots, ruling out the normal "look at both pages side by side"
  approach to pixel-matching.
- **Action:** Adopted computed-style diffing instead — opened the reference
  and the clone in two browser tabs, extracted `getComputedStyle` /
  `getBoundingClientRect` / DOM structure via JS execution, and diffed the
  JSON output field by field (padding, colors, font sizes, positions).
- **Also established:** always re-verify console errors on a **freshly
  opened** tab, since Vite HMR left long-lived tabs with stale-module
  `ReferenceError`s after many edits.

### Step 1: Listing page — spacing, container, and header pass

- **Prompts:** "check pixel by pixels what is diffrence..." / "bookingCard is
  sticky till celedar boundry" / "don't leave space in left area after
  calendar section..."
- **Action:** Fixed the sticky `BookingCard` boundary to end exactly at the
  calendar section (verified `aside.bottom === calendarBottom`), made
  `container-ab` padding responsive (80px / 40px / 24px breakpoints, was a
  flat 40px), and corrected [`Header.tsx`](src/components/airbnb/Header.tsx)
  dimensions (search-bar house icon 24px→48px, icon buttons 44px→40px) plus
  swapped in the reference's real wordmark SVG logo.
- **Verified:** live computed-style checks after each fix; `tsc --noEmit` +
  `eslint --fix` on every changed file.

### Step 2: Rating grid, calendar, and location section

- **Prompts:** "increase size of that middle rating as in reference also add
  space and horizontal line..." / screenshots of the rating-breakdown grid
  and "remove extra: Decor2, Indoor spaces2, Location2".
- **Action:** Fixed the rating-breakdown grid to a single 7-column row with
  column dividers and 32px icons (was 20px, wrapping to 2 rows); switched the
  ratings-tag row from `flex-wrap` to a non-wrapping horizontally-scrollable
  track, matching the reference's actual mechanism instead of hiding data;
  replaced the real OpenStreetMap iframe in
  [`ListingDetails.tsx`](src/components/airbnb/ListingDetails.tsx) with the
  reference's decorative CSS "fake map" (gradient coastline, grid overlay,
  pin); fixed the calendar's check-in/check-out range highlight to use the
  reference's half-gradient blend on the boundary cells instead of a hard
  edge.

### Step 3: Photo Tour — entry point and sticky-scroll bug

- **Prompt:** screen recording — "this what happening in scrolling of photo
  tour can you see the left side".
- **Problem found:** category labels in
  [`PhotoTour.tsx`](src/components/airbnb/PhotoTour.tsx) scrolled away with
  the page instead of staying pinned next to their (taller) photo stack,
  leaving a large blank gap under short categories.
- **Action:** Added `sticky top-5` to the category-label column (reference's
  actual mechanism, confirmed via DOM inspection), matched the reference's
  even `grid-cols-2` split (was an asymmetric 1fr/1.6fr). Also fixed the
  hero-image click flow — hero photos were opening the Lightbox directly;
  the assignment brief and the reference both route hero-image clicks to the
  Photo Tour, with the Lightbox reachable only from a photo inside it.

### Step 4: Lightbox — boundaries, focus, and hover state

- **Action:** Replaced infinite prev/next wraparound with the reference's
  boundary-clamping (verified: 45 `ArrowRight` presses from photo 1 lands and
  stays at "43 of 43", Next disabled); added the missing Tab/Shift+Tab focus
  trap (present in Photo Tour but absent here); fixed prev/next button hover
  from a scale-up (`hover:scale-105`) to the reference's background-dim
  (`hover:bg-secondary`, no hover scale, `active:scale-[.92]`).

### Step 5: AmenitiesModal rebuild

- **Prompts:** two screen recordings of the reference's amenities modal —
  "this is how aminities is looking visually in reference web page" / "make
  AmenitiesModal proper it is not proper".
- **Problem found:** [`AmenitiesModal.tsx`](src/components/airbnb/AmenitiesModal.tsx)
  rendered plain text with no icons, no per-item dividers, 33 items across 9
  categories (reference has 44 across 12 — three categories, Entertainment/
  Family/Outdoor, were missing entirely), and the close button in the wrong
  corner.
- **Action:** Filled in the missing categories/items from the reference's
  actual list, added a per-item `lucide-react` icon mapped from frame-by-frame
  video analysis, added the full-width divider under every row, moved the
  close button to top-left. Iterated a second time after four icon
  substitutes (Toaster, Blender, Cooker, Self check-in) were confirmed wrong
  against a clearer recording.

### Step 6: Full-page hover/interaction sweep

- **Prompt:** screen recording hovering every clickable element on the
  reference — "i made again video of whole web page so make sure to follow
  my mouse pointer".
- **Action:** Extracted and reviewed ~70 frames via contact sheets; found
  that clicking Save/Heart on the reference triggers a wishlist toast
  ("Added to wishlist" / "Removed from wishlist") that
  [`routes/index.tsx`](src/routes/index.tsx) was missing entirely — added it.

### Step 7: Accessibility pass

- **Action:** Added the reference's skip-to-content link (was missing
  entirely) targeting a new `id="main"`; added focus-restoration to Photo
  Tour and Lightbox on close (they focus their close button on open but
  never returned focus to the trigger element — `AmenitiesModal`/`ShareModal`
  get this for free from Radix, the hand-rolled overlays didn't); added
  `aria-current="location"` to the active `StickySubNav` tab.

### Step 8: Architecture documentation

- **Deliverable:** [`ARCHITECTURE.md`](ARCHITECTURE.md) (pre-existing,
  cross-linked) and [`docs/architecture-diagram.svg`](docs/architecture-diagram.svg) —
  CDN-first frontend, independently-scaled services (Listings, Search,
  Booking, Payments, Users/Auth, Reviews, Messaging), Postgres sharded by
  region with a Kafka/CDC-fed Elasticsearch cluster decoupled from booking
  writes, S3+CDN media path, multi-region Kubernetes deployment.
- **Verified:** an automated pass over the SVG's own `<text>` bounding boxes
  (0 overlapping labels) and every arrow endpoint's target box, after a
  user-supplied version of the diagram was found to have four backwards/
  misdirected arrows and was fixed and adopted in its place.

### Step 9: Claude Code project configuration

- **Deliverable:** [`.claude/agents/pixel-reference-auditor.md`](.claude/agents/pixel-reference-auditor.md)
  and [`.claude/skills/compare-with-reference/SKILL.md`](.claude/skills/compare-with-reference/SKILL.md) —
  formalize the computed-style-diffing methodology from Step 0 as a reusable
  subagent/skill, documented in [`AGENTS.md`](AGENTS.md).

### Step 10: Verification & packaging

- **Action:** `tsc --noEmit` and `eslint --fix` after every change throughout
  (not just at the end); full-project `eslint .` pass before packaging
  (caught and fixed a stray CRLF line-ending issue, no functional errors);
  rewrote [`README.md`](README.md) from the generic scaffold template to
  describe the actual project.
- **Result:** zero TypeScript errors, zero ESLint errors, zip built via
  `git archive` from the committed tree (`Airbnb-Clone App Assignment.zip`,
  197 files) so nothing untracked or uncommitted leaks into the submission.
