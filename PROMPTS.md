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

### Step -1: Original build prompt (Lovable)

The project started in [Lovable](https://lovable.dev) with this prompt,
verbatim:

> Build a pixel-accurate, fully responsive clone of this listing page:
> https://airbnb-clone-umber-two.vercel.app/
>
> Use the reference URL as the visual and behavioral source of truth. Recreate the exact Airbnb-style property-detail experience, including spacing, typography, colors, border radii, shadows, icon sizing, sticky elements, and responsive breakpoints. Do not use an iframe or embed the reference site.
>
> Page content:
>
> * Listing title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"
> * Location/type: "Entire serviced apartment in Candolim, India"
> * Meta: "3 guests · 1 bedroom · 1 bed · 1 bathroom"
> * Rating: 4.95, 19 reviews
> * Price: ₹28,499 for 5 nights
> * Host: Mirashya Homes, 2 years hosting
> * Dates: 18 Oct 2026 – 23 Oct 2026
> * Include all visible sections: photo gallery, guest-favourite rating badge, host row, three feature highlights, description, sleeping arrangements, amenities, calendar/reservation card, reviews, location, host profile, policies, and nearby-stays carousel.
>
> Desktop layout:
>
> * White sticky header with Airbnb-style logo at left, centered pill search bar ("Anywhere / Anytime / Add guests"), and host/language/menu controls at right.
> * Centered content max-width around 1120px.
> * Listing title above a five-image collage: one large image on the left, four smaller images in a 2×2 grid on the right, with rounded outer corners and a "Show all photos" button overlay.
> * Share and Save controls aligned beside the title.
> * Main content below uses a two-column layout: wide article column on the left and a sticky booking card on the right.
> * Include the sticky section-navigation bar that appears on scroll with Photos, Amenities, Reviews, Location, price/rating, and Reserve button.
> * Booking card has a thin dark border, rounded corners, date and guest fields, pink/red Reserve button, cancellation note, and "You won't be charged yet" note.
>
> Design system:
>
> * Font: Airbnb Cereal if available; otherwise use a close system sans-serif such as Inter.
> * Main text #222; muted text #717171; dividers #dddddd; Airbnb accent #ff385c.
> * Use generous white space, 16px section dividers, 24–32px headings, 16px body copy, subtle hover states.
> * Use polished inline SVG or Lucide icons for search, globe, menu, share, heart, star, amenities, arrows, and calendar controls.
> * Use realistic property/interior images with a warm Goa holiday-apartment feel, ideally matching the reference image composition.
>
> Interactions:
>
> * "Show all photos" opens a full-screen/lightbox gallery with navigation.
> * Share opens a small modal or browser share fallback.
> * Save toggles a filled heart.
> * "Show more" expands description/reviews/location text.
> * Amenities opens a modal with the full amenities list.
> * Date fields open an interactive two-month calendar; update night count and price when dates change.
> * Guest selector updates guest count.
> * Reserve button shows a non-payment confirmation modal/toast only.
> * Sticky navigation smoothly scrolls to its matching section.
> * Nearby listings carousel supports next/previous controls.
>
> Responsive behavior:
>
> * On tablet/mobile, transform the hero collage into a swipeable image carousel.
> * Hide/simplify desktop search and navigation controls.
> * Stack content into one column.
> * Replace the desktop sticky booking card with a fixed bottom reservation bar showing price, rating, and Reserve.
> * Keep all layouts clean and faithful at 375px, 768px, and 1440px widths.
>
> Implementation requirements:
>
> * Use React/Next.js with clean reusable components and local mock data.
> * Include accessible labels, keyboard support for modals, visible focus states, semantic headings, and good image alt text.
> * Avoid placeholder boxes, generic lorem ipsum, or incomplete sections.
> * Ensure the final page visually matches the reference as closely as possible and has no console errors.

Lovable scaffolded the project as a Vite + TanStack Start app rather than
Next.js, and everything from Step 0 onward continued in Claude Code.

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
