import {
  Car,
  Dumbbell,
  Shield,
  Shirt,
  Sun,
  Tv,
  Utensils,
  Waves,
  Wifi,
  Wind,
  Home,
  Sparkles,
  CalendarCheck,
  MapPin,
  DoorOpen,
  Key,
  Bed,
  Sofa,
  GraduationCap,
  MessageCircle,
} from "lucide-react";
import { LaurelIcon, StarIcon } from "./icons";
import { AvailabilityCalendar } from "./AvailabilityCalendar";
import { listing } from "@/data/listing";
import { avatarColor } from "@/lib/avatar-color";

const amenityIcons = {
  wifi: Wifi,
  waves: Waves,
  car: Car,
  tv: Tv,
  wind: Wind,
  utensils: Utensils,
  dumbbell: Dumbbell,
  shirt: Shirt,
  shield: Shield,
  sun: Sun,
} as const;

const sleepIcons = {
  bed: Bed,
  sofa: Sofa,
} as const;

const highlightIcons = {
  home: Home,
  sparkles: Sparkles,
  calendar: CalendarCheck,
} as const;

function Divider() {
  return <hr className="my-8 border-t border-border" />;
}

export function ListingDetailsTop() {
  return (
    <div>
      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="text-[1.375rem] font-semibold tracking-[-0.01em]">
          {listing.subtitle}
        </h2>
        <p className="mt-1 text-base text-foreground/90">{listing.specs.join(" · ")}</p>
      </section>

      <section
        aria-label="Guest favourite"
        className="mt-6 flex items-center gap-6 rounded-2xl border border-border px-6 py-5"
      >
        <div className="flex items-center gap-1">
          <LaurelIcon className="h-10 w-6" />
          <span className="text-center text-[0.9375rem] font-semibold leading-tight">
            Guest
            <br />
            favourite
          </span>
          <LaurelIcon className="h-10 w-6" flip />
        </div>
        <p className="flex-1 text-[0.9375rem] leading-snug">
          One of the most loved homes on Airbnb, according to guests
        </p>
        <div className="text-center">
          <div className="text-[1.375rem] font-semibold">{listing.rating}</div>
          <div className="flex justify-center gap-0.5" aria-label={`${listing.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="size-2.5" />
            ))}
          </div>
        </div>
        <div className="h-10 w-px bg-border" aria-hidden="true" />
        <div className="text-center">
          <div className="text-[1.375rem] font-semibold">{listing.reviewCount}</div>
          <a href="#reviews" className="text-xs underline underline-offset-2">
            Reviews
          </a>
        </div>
      </section>

      <Divider />

      <section aria-label="Host" className="flex items-center gap-4">
        <span
          className={`grid size-12 place-items-center rounded-full text-lg font-semibold text-avatar-foreground ${avatarColor(
            listing.host.name,
          )}`}
        >
          {listing.host.initial}
        </span>
        <div>
          <p className="font-semibold">Hosted by {listing.host.name}</p>
          <p className="text-sm text-muted-foreground">
            {listing.host.role} · {listing.host.hostingYears} years hosting
          </p>
        </div>
      </section>

      <Divider />

      <section aria-label="Property highlights" className="space-y-6">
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

      <Divider />

      <section aria-labelledby="about-heading">
        <h2 id="about-heading" className="text-[1.375rem] font-semibold">
          About this place
        </h2>
        <p className="mt-4 whitespace-pre-line text-[1.0625rem] leading-relaxed">{listing.description}</p>
      </section>

      <Divider />

      <section aria-labelledby="sleep-heading">
        <h2 id="sleep-heading" className="text-[1.375rem] font-semibold">
          Where you'll sleep
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4">
          {listing.sleepingArrangements.map((s) => {
            const Icon = sleepIcons[s.icon];
            return (
              <li key={s.room} className="rounded-xl border border-border p-5">
                <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
                <p className="mt-6 font-medium">{s.room}</p>
                <p className="text-sm text-muted-foreground">{s.detail}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <Divider />

      <section aria-labelledby="amenities-heading">
        <h2 id="amenities-heading" className="text-[1.375rem] font-semibold">
          What this place offers
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
          {listing.amenities.map((a) => {
            const Icon = amenityIcons[a.icon];
            return (
              <li key={a.label} className="flex items-center gap-4 text-[1.0625rem]">
                <Icon className="size-6 shrink-0" strokeWidth={1.4} aria-hidden="true" />
                {a.label}
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="mt-8 rounded-lg border border-foreground px-5 py-3 text-base font-semibold transition-colors hover:bg-secondary"
        >
          Show all 34 amenities
        </button>
      </section>

      <Divider />

      <section aria-label="Guest favourite detail" className="flex flex-col items-center text-center">
        <div className="flex items-center gap-2">
          <LaurelIcon className="h-16 w-9" />
          <span className="text-5xl font-semibold">{listing.rating}</span>
          <LaurelIcon className="h-16 w-9" flip />
        </div>
        <p className="mt-4 text-xl font-semibold">Guest favourite</p>
        <p className="mt-2 max-w-md text-[0.9375rem] text-muted-foreground">
          This home is a guest favourite based on ratings, reviews and reliability
        </p>

        <dl className="mt-10 grid w-full grid-cols-3 gap-x-8 gap-y-6 text-left sm:grid-cols-4">
          {listing.ratingBreakdown.map((r) => (
            <div key={r.label}>
              <dt className="text-sm text-muted-foreground">{r.label}</dt>
              <dd className="text-lg font-semibold">{r.value.toFixed(1)}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {listing.ratingTags.map((t) => (
            <li
              key={t.label}
              className="rounded-full border border-border px-4 py-2 text-sm"
            >
              {t.label} <span className="text-muted-foreground">{t.count}</span>
            </li>
          ))}
        </ul>
      </section>

      <Divider />

      <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-28">
        <h2 id="reviews-heading" className="flex items-center gap-2 text-[1.375rem] font-semibold">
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
          {listing.reviews.map((review) => (
            <li key={review.id}>
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-10 place-items-center rounded-full font-semibold text-avatar-foreground ${avatarColor(
                    review.name,
                  )}`}
                  aria-hidden="true"
                >
                  {review.name[0]}
                </span>
                <div>
                  <p className="font-medium">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{review.date}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed">{review.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <Divider />

      <AvailabilityCalendar />
    </div>
  );
}

export function ListingDetailsBottom() {
  return (
    <div>
      <section aria-labelledby="location-heading">
        <h2 id="location-heading" className="text-[1.375rem] font-semibold">
          Where you'll be
        </h2>
        <p className="mt-2 flex items-center gap-2 text-[1.0625rem]">
          <MapPin className="size-5" strokeWidth={1.5} aria-hidden="true" />
          {listing.location.name}
        </p>
        <div className="mt-4 h-[380px] overflow-hidden rounded-2xl border border-border bg-secondary">
          <iframe
            title={`Map showing the approximate location in ${listing.location.name}`}
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.7428%2C15.5035%2C73.7828%2C15.5335&layer=mapnik&marker=15.5185%2C73.7628"
            loading="lazy"
            className="h-full w-full border-0"
          />
        </div>
        <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">
          {listing.location.blurb}
        </p>
      </section>

      <Divider />

      <section aria-labelledby="meet-host-heading" className="grid grid-cols-[minmax(0,260px)_1fr] gap-8">
        <div>
          <h2 id="meet-host-heading" className="text-[1.375rem] font-semibold">
            Meet your host
          </h2>
          <div className="mt-4 rounded-2xl border border-border p-6">
            <span
              className={`grid size-16 place-items-center rounded-full text-xl font-semibold text-avatar-foreground ${avatarColor(
                listing.host.name,
              )}`}
            >
              {listing.host.initial}
            </span>
            <p className="mt-4 text-lg font-semibold">{listing.hostDetail.companyName}</p>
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
          <p className="mt-4 flex items-center gap-2 text-sm">Born in the {listing.hostDetail.bornDecade}</p>
          <p className="mt-2 flex items-center gap-2 text-sm">
            <GraduationCap className="size-5" strokeWidth={1.5} aria-hidden="true" />
            Where I went to school: {listing.hostDetail.school}
          </p>
        </div>

        <div>
          <p className="font-medium">Co-Hosts</p>
          <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {listing.hostDetail.coHosts.map((name) => (
              <li key={name} className="flex items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold text-avatar-foreground ${avatarColor(
                    name,
                  )}`}
                  aria-hidden="true"
                >
                  {name[0]}
                </span>
                <span className="text-sm">{name}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 font-medium">Host details</p>
          <p className="mt-3 text-[0.9375rem]">Response rate: {listing.hostDetail.responseRate}</p>
          <p className="text-[0.9375rem]">Responds {listing.hostDetail.responseTime}</p>

          <button
            type="button"
            className="mt-6 flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-base font-semibold text-background transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden="true" />
            Message host
          </button>

          <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
            <Shield className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            To help protect your payment, always use Airbnb to send money and communicate with hosts.
          </p>
        </div>
      </section>

      <Divider />

      <section aria-labelledby="know-heading">
        <h2 id="know-heading" className="text-[1.375rem] font-semibold">
          Things to know
        </h2>
        <div className="mt-6 grid grid-cols-3 gap-8 text-[0.9375rem]">
          <div>
            <p className="flex items-center gap-2 font-medium">
              <Key className="size-5" strokeWidth={1.5} aria-hidden="true" />
              House rules
            </p>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>Check-in after 2:00 pm</li>
              <li>Checkout before 11:00 am</li>
              <li>3 guests maximum</li>
            </ul>
          </div>
          <div>
            <p className="flex items-center gap-2 font-medium">
              <Shield className="size-5" strokeWidth={1.5} aria-hidden="true" />
              Safety &amp; property
            </p>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>Smoke alarm installed</li>
              <li>Carbon monoxide alarm</li>
              <li>Pool without a gate or lock</li>
            </ul>
          </div>
          <div>
            <p className="flex items-center gap-2 font-medium">
              <DoorOpen className="size-5" strokeWidth={1.5} aria-hidden="true" />
              Cancellation policy
            </p>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>Free cancellation for 48 hours</li>
              <li>Review the full policy before booking</li>
            </ul>
          </div>
        </div>
      </section>

      <Divider />

      <section aria-labelledby="nearby-heading">
        <h2 id="nearby-heading" className="text-[1.375rem] font-semibold">
          More stays nearby
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
          {listing.nearbyStays.map((stay) => (
            <li key={stay.title}>
              <p className="text-[0.9375rem] font-medium leading-snug">{stay.title}</p>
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
