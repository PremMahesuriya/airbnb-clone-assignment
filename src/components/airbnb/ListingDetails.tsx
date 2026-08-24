import { useRef, useState } from "react";
import {
  Car,
  Waves,
  Wifi,
  Bath,
  Laptop,
  PawPrint,
  Video,
  CircleSlash,
  UtensilsCrossed,
  Home,
  Sparkles,
  CalendarCheck,
  Search,
  Plus,
  Minus,
  Key,
  Bed,
  Sofa,
  GraduationCap,
  MessageCircle,
  Shield,
  ClipboardCheck,
  MapPinned,
  Tag,
  Shirt,
  Briefcase,
  BookOpen,
  Image as ImageIcon,
  CalendarX,
  Umbrella,
  Fan,
  Smartphone,
  Palette,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { StarIcon, ChevronLeft, ChevronRight } from "./icons";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { AmenitiesModal } from "./AmenitiesModal";
import { listing } from "@/data/listing";
import { avatarColor } from "@/lib/avatar-color";
import laurelLeft from "@/assets/ref/laurel-left.png";
import laurelRight from "@/assets/ref/laurel-right.png";
import chipComfort from "@/assets/ref/chips/comfort.png";
import chipAccuracy from "@/assets/ref/chips/accuracy.png";
import chipHotTub from "@/assets/ref/chips/hot-tub.png";
import chipCondition from "@/assets/ref/chips/condition.png";
import chipHospitality from "@/assets/ref/chips/hospitality.png";
import chipCleanliness from "@/assets/ref/chips/cleanliness.png";
import chipAmenities from "@/assets/ref/chips/amenities.png";
import chipDecor from "@/assets/ref/chips/decor.png";
import chipIndoorSpaces from "@/assets/ref/chips/indoor-spaces.png";
import chipLocation from "@/assets/ref/chips/location.png";

const amenityIcons = {
  utensils: UtensilsCrossed,
  wifi: Wifi,
  laptop: Laptop,
  car: Car,
  waves: Waves,
  bath: Bath,
  paw: PawPrint,
  video: Video,
  alarmOff: CircleSlash,
} as const;

const highlightIcons = {
  home: Home,
  sparkles: Sparkles,
  calendar: CalendarCheck,
  outdoor: Umbrella,
  cool: Fan,
  selfCheckin: Smartphone,
} as const;

const ratingIcons = {
  cleanliness: Sparkles,
  accuracy: ClipboardCheck,
  checkin: Key,
  communication: MessageCircle,
  location: MapPinned,
  value: Tag,
} as const;

const tagChipImages = {
  bed: chipComfort,
  check: chipAccuracy,
  bath: chipHotTub,
  shirt: chipCondition,
  briefcase: chipHospitality,
  book: chipCleanliness,
  image: chipAmenities,
  palette: chipDecor,
  sofa: chipIndoorSpaces,
  location: chipLocation,
} as const;

const REVIEW_PREVIEW_LENGTH = 260;
const NEARBY_PAGE_SIZE = 5;
const NEARBY_STEP = 3;

function Divider() {
  return <hr className="border-t border-border" />;
}

export function ListingDetailsTop() {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [amenitiesOpen, setAmenitiesOpen] = useState(false);

  return (
    <div>
      <section aria-labelledby="overview-heading" className="pb-8">
        <h2 id="overview-heading" className="text-[1.375rem] font-medium tracking-[-0.01em]">
          {listing.subtitle}
        </h2>
        <p className="mt-1 text-base text-foreground/90">{listing.specs.join(" · ")}</p>
      </section>

      <section
        aria-label="Guest favourite"
        className="mb-8 flex items-center gap-6 rounded-2xl border border-border px-6 py-5"
      >
        <div className="flex items-center gap-1">
          <img src={laurelLeft} alt="" className="h-10 w-6" aria-hidden="true" />
          <span className="text-center text-[0.9375rem] font-medium leading-tight">
            Guest
            <br />
            favourite
          </span>
          <img src={laurelRight} alt="" className="h-10 w-6" aria-hidden="true" />
        </div>
        <p className="flex-1 text-[0.9375rem] leading-snug">
          One of the most loved homes on Airbnb, according to guests
        </p>
        <div className="text-center">
          <div className="text-[1.375rem] font-medium">{listing.rating}</div>
          <div
            className="flex justify-center gap-0.5"
            aria-label={`${listing.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="size-2.5" />
            ))}
          </div>
        </div>
        <div className="h-10 w-px bg-border" aria-hidden="true" />
        <div className="text-center">
          <div className="text-[1.375rem] font-medium">{listing.reviewCount}</div>
          <a href="#reviews" className="text-xs underline underline-offset-2">
            Reviews
          </a>
        </div>
      </section>

      <Divider />

      <section aria-label="Host" className="flex items-center gap-4 py-8">
        <img
          src={listing.hostDetail.avatar}
          alt={listing.host.name}
          width={48}
          height={48}
          className="size-12 rounded-full object-cover"
        />
        <div>
          <p className="font-medium">Hosted by {listing.host.name}</p>
          <p className="text-sm text-muted-foreground">{listing.host.hostingYears} years hosting</p>
        </div>
      </section>

      <Divider />

      <section aria-label="Property highlights" className="space-y-6 py-8">
        {listing.highlights.map((h) => {
          const Icon = highlightIcons[h.icon];
          return (
            <div key={h.title} className="flex gap-5">
              <Icon className="mt-0.5 size-6 shrink-0" strokeWidth={1.4} aria-hidden="true" />
              <div>
                <p className="font-medium">{h.title}</p>
                <p className="text-[0.9375rem] text-muted-foreground">{h.description}</p>
              </div>
            </div>
          );
        })}
      </section>

      <section aria-label="About this place" className="border-t border-border pt-6.5 pb-8">
        <div className="mb-2 rounded-xl bg-secondary px-4.5 py-4 text-sm">
          {listing.translatedNote}{" "}
          <a href="#" className="font-medium underline underline-offset-2">
            Show original
          </a>
        </div>
        <p
          className={`whitespace-pre-line text-base leading-relaxed ${
            descriptionExpanded
              ? ""
              : "max-h-[6.2em] overflow-hidden [mask-image:linear-gradient(#000_62%,transparent)]"
          }`}
        >
          {listing.description}
        </p>
        <button
          type="button"
          onClick={() => setDescriptionExpanded((v) => !v)}
          className="mt-3.5 inline-flex items-center gap-1.5 text-base font-medium underline underline-offset-2"
        >
          {descriptionExpanded ? "Show less" : "Show more"}
          {descriptionExpanded ? (
            <ChevronUp className="size-2.5" />
          ) : (
            <ChevronDown className="size-2.5" />
          )}
        </button>
      </section>

      <section aria-labelledby="sleep-heading" className="py-8">
        <h2 id="sleep-heading" className="text-[1.375rem] font-medium">
          Where you'll sleep
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4">
          {listing.sleepingArrangements.map((s) => (
            <li key={s.room} className="overflow-hidden rounded-xl border border-border">
              <img
                src={s.photo}
                alt={s.alt}
                width={640}
                height={480}
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
              <div className="p-4">
                <p className="font-medium">{s.room}</p>
                <p className="text-sm text-muted-foreground">{s.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Divider />

      <section id="amenities" aria-labelledby="amenities-heading" className="scroll-mt-28 py-8">
        <h2 id="amenities-heading" className="text-[1.375rem] font-medium">
          What this place offers
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
          {listing.amenities.map((a) => {
            const Icon = a.unavailable ? CircleSlash : amenityIcons[a.icon];
            return (
              <li
                key={a.label}
                className={`flex items-center gap-4 text-base ${
                  a.unavailable ? "text-muted-foreground line-through" : ""
                }`}
              >
                <Icon className="size-6 shrink-0" strokeWidth={1.4} aria-hidden="true" />
                {a.label}
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          onClick={() => setAmenitiesOpen(true)}
          className="mt-8 rounded-lg border border-foreground px-5 py-3 text-base font-medium transition-colors hover:bg-secondary"
        >
          Show all 50 amenities
        </button>
        <AmenitiesModal open={amenitiesOpen} onOpenChange={setAmenitiesOpen} />
      </section>

      <Divider />

      <AvailabilityCalendar />
    </div>
  );
}

const NEIGHBOURHOOD_PREVIEW_LENGTH = 140;

export function ListingDetailsBottom() {
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});
  const [neighbourhoodExpanded, setNeighbourhoodExpanded] = useState(false);
  const [nearbyIndex, setNearbyIndex] = useState(0);
  const nearbyTrackRef = useRef<HTMLUListElement>(null);
  const maxIndex = listing.nearbyStays.length - NEARBY_PAGE_SIZE;
  const totalPages = Math.round(maxIndex / NEARBY_STEP) + 1;
  const nearbyPage = Math.round(nearbyIndex / NEARBY_STEP) + 1;

  const scrollNearby = (dir: 1 | -1) => {
    const track = nearbyTrackRef.current;
    const card = track?.children[0] as HTMLElement | undefined;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    track.scrollBy({
      left: (card.getBoundingClientRect().width + gap) * NEARBY_STEP * dir,
      behavior: "smooth",
    });
    setNearbyIndex((i) => Math.min(maxIndex, Math.max(0, i + NEARBY_STEP * dir)));
  };

  return (
    <div>
      <Divider />

      <section
        aria-label="Guest favourite detail"
        className="flex flex-col items-center py-12 text-center"
      >
        <div className="flex items-center gap-2">
          <img
            src={laurelLeft}
            alt=""
            className="h-[110px] w-auto object-contain max-[743px]:h-[76px]"
            aria-hidden="true"
          />
          <span className="text-[100px] leading-none font-medium tracking-[-0.03em] max-[743px]:text-[64px]">
            {listing.rating}
          </span>
          <img
            src={laurelRight}
            alt=""
            className="h-[110px] w-auto object-contain max-[743px]:h-[76px]"
            aria-hidden="true"
          />
        </div>
        <p className="mt-4 text-xl font-medium">Guest favourite</p>
        <p className="mt-2 max-w-md text-[0.9375rem] text-muted-foreground">
          This home is a guest favourite based on ratings, reviews and reliability
        </p>
        <button type="button" className="mt-2 text-sm font-medium underline underline-offset-2">
          How reviews work
        </button>

        <dl className="mt-10 grid w-full grid-cols-[1.4fr_repeat(6,1fr)] gap-y-8 py-2 pb-10 text-left max-[1128px]:grid-cols-2 max-[743px]:grid-cols-1">
          <div className="px-6 max-[1128px]:px-0 max-[1128px]:py-2.5">
            <dt className="mb-3 text-sm font-medium">Overall rating</dt>
            <dd className="space-y-1">
              {listing.overallRatingDistribution.map((row) => (
                <div key={row.stars} className="flex items-center gap-2">
                  <span className="w-2 text-[0.6875rem] text-muted-foreground">{row.stars}</span>
                  <span className="h-1 w-16 overflow-hidden rounded-full bg-border">
                    <span
                      className="block h-full rounded-full bg-foreground"
                      style={{ width: `${row.pct}%` }}
                    />
                  </span>
                </div>
              ))}
            </dd>
          </div>
          {listing.ratingBreakdown.map((r) => {
            const Icon = ratingIcons[r.icon];
            return (
              <div
                key={r.label}
                className="flex flex-col border-l border-border px-6 max-[1128px]:border-l-0 max-[1128px]:px-0 max-[1128px]:py-2.5"
              >
                <dt className="mb-3 text-sm font-medium">{r.label}</dt>
                <dd className="mb-2 text-lg font-medium">{r.value.toFixed(1)}</dd>
                <Icon className="size-8" strokeWidth={1.5} aria-hidden="true" />
              </div>
            );
          })}
        </dl>

        <ul
          className="mt-10 flex w-full gap-3 overflow-x-auto px-6 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {listing.ratingTags.map((t) => (
            <li
              key={t.label}
              className="flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm"
            >
              <img src={tagChipImages[t.icon]} alt="" width={20} height={20} className="size-5" />
              {t.label} <span className="text-muted-foreground">{t.count}</span>
            </li>
          ))}
        </ul>
      </section>

      <Divider />

      <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-28 py-12">
        <h2 id="reviews-heading" className="flex items-center gap-2 text-[1.375rem] font-medium">
          <StarIcon className="size-4" />
          {listing.rating} · {listing.reviewCount} reviews
        </h2>

        <dl className="mt-6 grid grid-cols-2 gap-x-12 gap-y-3">
          {listing.ratingBreakdown.map((r) => (
            <div key={r.label} className="flex items-center gap-4">
              <dt className="w-32 text-sm">{r.label}</dt>
              <dd className="flex flex-1 items-center gap-3">
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-border">
                  <span
                    className="block h-full rounded-full bg-foreground transition-[width] duration-500"
                    style={{ width: `${(r.value / 5) * 100}%` }}
                  />
                </span>
                <span className="text-xs tabular-nums">{r.value.toFixed(1)}</span>
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-8 grid grid-cols-2 gap-x-12 gap-y-8">
          {listing.reviews.map((review) => {
            const expanded = expandedReviews[review.id];
            const truncated = review.body.length > REVIEW_PREVIEW_LENGTH;
            return (
              <li key={review.id}>
                <div className="flex items-center gap-3">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-full object-cover"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className={`grid size-10 place-items-center rounded-full font-medium text-avatar-foreground ${avatarColor(
                        review.name,
                      )}`}
                      aria-hidden="true"
                    >
                      {review.name[0]}
                    </span>
                  )}
                  <div>
                    <p className="text-[0.9375rem] font-medium">{review.name}</p>
                    <p className="text-[13px] text-muted-foreground">{review.joinedOn}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
                  <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <StarIcon key={i} className="size-2" />
                    ))}
                  </div>
                  <span aria-hidden="true">·</span>
                  {review.date}
                </div>
                <p
                  className={`mt-2 whitespace-pre-line text-[0.9375rem] leading-relaxed ${
                    expanded ? "" : "line-clamp-4"
                  }`}
                >
                  {review.body}
                </p>
                {truncated && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedReviews((prev) => ({ ...prev, [review.id]: !expanded }))
                    }
                    className="mt-1 text-sm font-medium underline underline-offset-2"
                  >
                    {expanded ? "Show less" : "Show more"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="mt-8 rounded-lg border border-foreground px-5 py-3 text-base font-medium transition-colors hover:bg-secondary"
        >
          Show all {listing.reviewCount} reviews
        </button>
      </section>

      <Divider />

      <section id="location" aria-labelledby="location-heading" className="scroll-mt-28 py-12">
        <h2 id="location-heading" className="mb-6 text-[1.375rem] font-medium">
          Where you'll be
        </h2>
        <p className="mb-6 text-base">{listing.location.name}</p>
        <div
          aria-label="Approximate location map"
          className="relative h-[480px] overflow-hidden rounded-xl [background:radial-gradient(circle_at_30%_40%,#cfe3c8_0_6%,transparent_6%),radial-gradient(circle_at_70%_60%,#cfe3c8_0_8%,transparent_8%),linear-gradient(115deg,#acd3e6_0_34%,#e9f0e4_34%_100%)] max-[743px]:h-[360px]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(180,180,170,.5)_1px,transparent_1px),linear-gradient(0deg,rgba(180,180,170,.35)_1px,transparent_1px)] bg-[length:90px_90px] opacity-50" />
          <button
            type="button"
            aria-label="Search nearby"
            className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)]"
          >
            <Search className="size-5" strokeWidth={2} />
          </button>
          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              type="button"
              aria-label="Zoom in"
              className="flex size-10 items-center justify-center rounded-lg bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)]"
            >
              <Plus className="size-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              className="flex size-10 items-center justify-center rounded-lg bg-white shadow-[0_2px_6px_rgba(0,0,0,0.2)]"
            >
              <Minus className="size-5" strokeWidth={2} />
            </button>
          </div>
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground text-background shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
          >
            <Home className="size-6" strokeWidth={2} />
          </div>
        </div>
        <p className="mt-4.5 text-sm text-muted-foreground">{listing.location.exactLocationNote}</p>

        <div className="mt-10">
          <h3 className="mb-3 text-lg font-medium">Neighbourhood highlights</h3>
          <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
            {neighbourhoodExpanded
              ? listing.location.neighbourhoodHighlights
              : `${listing.location.neighbourhoodHighlights.slice(0, NEIGHBOURHOOD_PREVIEW_LENGTH)}…`}
          </p>
          <button
            type="button"
            onClick={() => setNeighbourhoodExpanded((v) => !v)}
            className="mt-3.5 inline-flex items-center gap-1.5 text-base font-medium underline underline-offset-2"
          >
            {neighbourhoodExpanded ? "Show less" : "Show more"}
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </section>

      <Divider />

      <section
        aria-labelledby="meet-host-heading"
        className="grid grid-cols-[minmax(0,260px)_1fr] gap-8 py-12"
      >
        <div>
          <h2 id="meet-host-heading" className="text-[1.375rem] font-medium">
            Meet your host
          </h2>
          <div className="mt-4 rounded-2xl border border-border p-6">
            <img
              src={listing.hostDetail.avatar}
              alt={listing.hostDetail.companyName}
              width={64}
              height={64}
              className="size-16 rounded-full object-cover"
            />
            <p className="mt-4 text-[26px] font-medium">{listing.hostDetail.companyName}</p>
            <p className="text-sm text-muted-foreground">Host</p>
            <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Reviews</dt>
                <dd className="font-medium">{listing.hostDetail.reviewCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Rating</dt>
                <dd className="font-medium">{listing.hostDetail.rating}★</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Years hosting</dt>
                <dd className="font-medium">{listing.hostDetail.hostingYears}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm">
            Born in the {listing.hostDetail.bornDecade}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm">
            <GraduationCap className="size-5" strokeWidth={1.5} aria-hidden="true" />
            Where I went to school: {listing.hostDetail.school}
          </p>
        </div>

        <div>
          <p className="font-medium">Co-Hosts</p>
          <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {listing.hostDetail.coHosts.map((coHost) => (
              <li key={coHost.name} className="flex items-center gap-3">
                {coHost.avatar ? (
                  <img
                    src={coHost.avatar}
                    alt=""
                    width={36}
                    height={36}
                    className="size-9 shrink-0 rounded-full object-cover"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-medium text-avatar-foreground ${avatarColor(
                      coHost.name,
                    )}`}
                    aria-hidden="true"
                  >
                    {coHost.name[0]}
                  </span>
                )}
                <span className="text-sm">{coHost.name}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 font-medium">Host details</p>
          <p className="mt-3 text-sm">Response rate: {listing.hostDetail.responseRate}</p>
          <p className="text-sm">Responds {listing.hostDetail.responseTime}</p>

          <button
            type="button"
            className="mt-6 flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-base font-medium text-background transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden="true" />
            Message host
          </button>

          <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
            <Shield className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            To help protect your payment, always use Airbnb to send money and communicate with
            hosts.
          </p>
        </div>
      </section>

      <Divider />

      <section aria-labelledby="know-heading" className="py-12">
        <h2 id="know-heading" className="text-[1.375rem] font-medium">
          Things to know
        </h2>
        <div className="mt-6 grid grid-cols-3 gap-8 text-[0.9375rem]">
          <div>
            <p className="flex items-center gap-2 font-medium">
              <CalendarX className="size-5" strokeWidth={1.5} aria-hidden="true" />
              Cancellation policy
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                Free cancellation before 17 October. Cancel before check-in on 18 October for a
                partial refund.
              </li>
              <li>Review this host's full policy for details.</li>
            </ul>
            <button type="button" className="mt-3 text-sm font-medium underline underline-offset-2">
              Learn more
            </button>
          </div>
          <div>
            <p className="flex items-center gap-2 font-medium">
              <Key className="size-5" strokeWidth={1.5} aria-hidden="true" />
              House rules
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Check-in after 2:00 pm</li>
              <li>Checkout before 11:00 am</li>
              <li>3 guests maximum</li>
            </ul>
            <button type="button" className="mt-3 text-sm font-medium underline underline-offset-2">
              Learn more
            </button>
          </div>
          <div>
            <p className="flex items-center gap-2 font-medium">
              <Shield className="size-5" strokeWidth={1.5} aria-hidden="true" />
              Safety &amp; property
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Carbon monoxide alarm not reported</li>
              <li>Smoke alarm not reported</li>
              <li>Exterior security cameras on property</li>
            </ul>
            <button type="button" className="mt-3 text-sm font-medium underline underline-offset-2">
              Learn more
            </button>
          </div>
        </div>
      </section>

      <Divider />

      <section aria-labelledby="nearby-heading" className="pt-12">
        <div className="flex items-center justify-between">
          <h2 id="nearby-heading" className="text-[1.375rem] font-medium">
            More stays nearby
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground" aria-live="polite">
              {nearbyPage} / {totalPages}
            </span>
            <button
              type="button"
              aria-label="Previous stays"
              disabled={nearbyIndex === 0}
              onClick={() => scrollNearby(-1)}
              className="icon-button size-8 border border-border-strong disabled:opacity-40 hover:enabled:border-foreground"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next stays"
              disabled={nearbyIndex >= maxIndex}
              onClick={() => scrollNearby(1)}
              className="icon-button size-8 border border-border-strong disabled:opacity-40 hover:enabled:border-foreground"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
        <ul
          ref={nearbyTrackRef}
          className="mt-6 flex gap-6 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {listing.nearbyStays.map((stay) => (
            <li
              key={stay.title}
              className="min-w-0 shrink-0 grow-0 basis-[calc((100%-96px)/5)] max-[1128px]:basis-[calc((100%-48px)/3)] max-[743px]:basis-[calc((100%-24px)/2)]"
            >
              <img
                src={stay.photo}
                alt={stay.title}
                width={320}
                height={240}
                loading="lazy"
                className="aspect-4/3 w-full rounded-xl object-cover"
              />
              <p className="mt-3 text-sm font-medium leading-snug">{stay.title}</p>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                {stay.price}
                <span aria-hidden="true">·</span>
                <StarIcon className="size-3" />
                {stay.rating}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
