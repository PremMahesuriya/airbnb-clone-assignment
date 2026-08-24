import { Flag, Tag } from "lucide-react";
import { toast } from "sonner";
import { StarIcon } from "./icons";
import { listing } from "@/data/listing";
import { useBooking, formatINR } from "@/lib/booking-context";

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function BookingCard() {
  const {
    checkIn,
    checkOut,
    guests,
    nights,
    subtotal,
    cleaningFee,
    serviceFee,
    total,
    setDates,
    setGuests,
  } = useBooking();

  const handleCheckIn = (value: string) => {
    if (!value) return;
    const next = new Date(`${value}T00:00:00`);
    if (next < checkOut) setDates(next, checkOut);
  };

  const handleCheckOut = (value: string) => {
    if (!value) return;
    const next = new Date(`${value}T00:00:00`);
    if (next > checkIn) setDates(checkIn, next);
  };

  return (
    <div className="sticky top-[112px] space-y-4">
      <div className="flex items-center gap-4 rounded-2xl border border-border p-5">
        <Tag
          className="size-6 shrink-0 fill-green-600 text-green-600"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <p className="flex-1 text-[0.9375rem]">
          Get 10% off your next stay.{" "}
          <span className="underline underline-offset-2">Terms apply.</span>
        </p>
        <button
          type="button"
          className="rounded-lg bg-secondary px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
        >
          Claim
        </button>
      </div>

      <div className="rounded-2xl border border-border-strong bg-card p-6 shadow-card">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[1.375rem] font-medium underline underline-offset-4">
            {formatINR(total)}
          </span>
          <span className="text-[1.0625rem] text-muted-foreground">for {nights} nights</span>
        </div>

        <div className="mt-4 rounded-xl border border-border-strong">
          <div className="grid grid-cols-2">
            <label className="cursor-pointer rounded-tl-xl border-r border-border px-3 py-2.5 transition-colors hover:bg-secondary">
              <span className="block text-[0.625rem] font-bold uppercase tracking-wide">
                Check-in
              </span>
              <input
                type="date"
                value={toISODate(checkIn)}
                onChange={(e) => handleCheckIn(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
                aria-label="Check-in date"
              />
            </label>
            <label className="cursor-pointer rounded-tr-xl px-3 py-2.5 transition-colors hover:bg-secondary">
              <span className="block text-[0.625rem] font-bold uppercase tracking-wide">
                Checkout
              </span>
              <input
                type="date"
                value={toISODate(checkOut)}
                onChange={(e) => handleCheckOut(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
                aria-label="Checkout date"
              />
            </label>
          </div>
          <label className="flex items-center justify-between border-t border-border px-3 py-2.5">
            <span>
              <span className="block text-[0.625rem] font-bold uppercase tracking-wide">
                Guests
              </span>
              <span className="text-sm">
                {guests} guest{guests > 1 ? "s" : ""}
              </span>
            </span>
            <span className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Decrease guests"
                disabled={guests <= 1}
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="icon-button size-7 border border-border-strong text-lg leading-none disabled:opacity-40 hover:enabled:border-foreground"
              >
                −
              </button>
              <button
                type="button"
                aria-label="Increase guests"
                disabled={guests >= listing.pricing.maxGuests}
                onClick={() => setGuests(Math.min(listing.pricing.maxGuests, guests + 1))}
                className="icon-button size-7 border border-border-strong text-lg leading-none disabled:opacity-40 hover:enabled:border-foreground"
              >
                +
              </button>
            </span>
          </label>
        </div>

        <p className="mt-4 rounded-lg bg-secondary px-4 py-3 text-center text-sm text-muted-foreground">
          Free cancellation before <span className="font-medium text-foreground">17 October</span>
        </p>

        <button
          type="button"
          onClick={() =>
            toast.success("Request sent!", {
              description: "This is a demo listing — no payment was taken.",
            })
          }
          className="mt-4 w-full rounded-full bg-[image:var(--rausch-gradient)] py-3.5 text-base font-medium text-primary-foreground transition-all duration-200 hover:brightness-95 active:scale-[0.99]"
        >
          Reserve
        </button>
        <p className="mt-3 text-center text-sm text-muted-foreground">You won't be charged yet</p>

        <dl className="mt-6 space-y-3 text-[0.9375rem]">
          <div className="flex justify-between">
            <dt className="underline underline-offset-2">
              {formatINR(listing.pricing.nightlyRate)} × {nights} night{nights > 1 ? "s" : ""}
            </dt>
            <dd>{formatINR(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="underline underline-offset-2">Cleaning fee</dt>
            <dd>{formatINR(cleaningFee)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="underline underline-offset-2">Airbnb service fee</dt>
            <dd>{formatINR(serviceFee)}</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-4 font-medium">
            <dt>Total before taxes</dt>
            <dd>{formatINR(total)}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        className="flex items-center gap-2 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground"
      >
        <Flag className="size-4" strokeWidth={1.5} aria-hidden="true" />
        Report this listing
      </button>

      <div className="flex items-center justify-center gap-2 text-sm">
        <StarIcon className="size-3" />
        <span className="font-medium">Rare find.</span>
        <span className="text-muted-foreground">This place is usually booked.</span>
      </div>
    </div>
  );
}
